import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type PhysicsThemeId =
  | 'solar-horizon'
  | 'spacetime-curvature'
  | 'quantum-interference'
  | 'prismatic-daylight';

export interface PhysicsThemeMeta {
  id: PhysicsThemeId;
  name: string;
  tag: string;
  mode: 'dark' | 'light';
  swatch: [string, string, string?];
  dotColor: string;
  backdrop: string;
}

export const PHYSICS_THEMES: PhysicsThemeMeta[] = [
  {
    id: 'solar-horizon',
    name: 'Solar Horizon',
    tag: 'Cosmic Starfield · Dark',
    mode: 'dark',
    swatch: ['#070d1b', '#f97316', '#22d3ee'],
    dotColor: '#f97316',
    backdrop: '#02040d',
  },
  {
    id: 'spacetime-curvature',
    name: 'Spacetime Curvature',
    tag: 'Gravity Well · UHD Dark',
    mode: 'dark',
    swatch: ['#040711', '#eab308', '#38bdf8'],
    dotColor: '#f59e0b',
    backdrop: '#040711',
  },
  {
    id: 'quantum-interference',
    name: 'Quantum Interference',
    tag: 'Wave Optics · UHD Dark',
    mode: 'dark',
    swatch: ['#060616', '#22d3ee', '#a855f7'],
    dotColor: '#22d3ee',
    backdrop: '#060616',
  },
  {
    id: 'prismatic-daylight',
    name: 'Prismatic Daylight',
    tag: 'Clean Study · Light',
    mode: 'light',
    swatch: ['#f8fafc', '#6366f1', '#06b6d4'],
    dotColor: '#6366f1',
    backdrop: '#f8fafc',
  },
];

const THEME_STORAGE_KEY = 'fluxlab_physics_theme';
const LIVE_BG_STORAGE_KEY = 'fluxlab_physics_live_bg';
const LEGACY_THEME_KEY = 'physicsCoreTheme';
const DEFAULT_THEME: PhysicsThemeId = 'solar-horizon';

function isValidThemeId(val: string | null): val is PhysicsThemeId {
  return (
    val === 'solar-horizon' ||
    val === 'spacetime-curvature' ||
    val === 'quantum-interference' ||
    val === 'prismatic-daylight'
  );
}

function readInitialTheme(): PhysicsThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidThemeId(saved)) return saved;

    // Graceful backward compatibility with existing users' light/dark setting
    const legacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'light') return 'prismatic-daylight';
    if (legacy === 'dark') return 'solar-horizon';
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME;
}

function readInitialLiveBg(): boolean {
  try {
    const saved = localStorage.getItem(LIVE_BG_STORAGE_KEY);
    if (saved === 'false' || saved === '0') return false;
    if (saved === 'true' || saved === '1') return true;
  } catch {
    // Ignore storage errors
  }
  return true;
}

export function getPhysicsThemeMeta(id: PhysicsThemeId): PhysicsThemeMeta {
  return PHYSICS_THEMES.find((t) => t.id === id) ?? PHYSICS_THEMES[0];
}

interface PhysicsThemeContextValue {
  theme: PhysicsThemeId;
  themeMeta: PhysicsThemeMeta;
  isDark: boolean;
  setTheme: (theme: PhysicsThemeId) => void;
  liveBgEnabled: boolean;
  setLiveBgEnabled: (enabled: boolean) => void;
  toggleLiveBg: () => void;
}

const PhysicsThemeContext = createContext<PhysicsThemeContextValue | null>(null);

export function PhysicsThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<PhysicsThemeId>(() => readInitialTheme());
  const [liveBgEnabled, setLiveBgState] = useState<boolean>(() => readInitialLiveBg());

  const themeMeta = useMemo(() => getPhysicsThemeMeta(theme), [theme]);
  const isDark = themeMeta.mode === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-physics-theme', theme);
    root.classList.toggle('dark', isDark);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      localStorage.setItem(LEGACY_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [theme, isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(LIVE_BG_STORAGE_KEY, String(liveBgEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [liveBgEnabled]);

  const setTheme = useCallback((next: PhysicsThemeId) => {
    setThemeState(next);
  }, []);

  const setLiveBgEnabled = useCallback((enabled: boolean) => {
    setLiveBgState(enabled);
  }, []);

  const toggleLiveBg = useCallback(() => {
    setLiveBgState((prev) => !prev);
  }, []);

  const value = useMemo<PhysicsThemeContextValue>(
    () => ({
      theme,
      themeMeta,
      isDark,
      setTheme,
      liveBgEnabled,
      setLiveBgEnabled,
      toggleLiveBg,
    }),
    [theme, themeMeta, isDark, setTheme, liveBgEnabled, setLiveBgEnabled, toggleLiveBg]
  );

  return (
    <PhysicsThemeContext.Provider value={value}>{children}</PhysicsThemeContext.Provider>
  );
}

export function usePhysicsTheme(): PhysicsThemeContextValue {
  const ctx = useContext(PhysicsThemeContext);
  if (!ctx) {
    throw new Error('usePhysicsTheme must be used within a PhysicsThemeProvider');
  }
  return ctx;
}
