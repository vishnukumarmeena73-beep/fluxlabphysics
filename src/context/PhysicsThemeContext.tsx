import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';

export type ThemeScope = 'hub' | 'physics';

export type HubThemeId =
  | 'knowledge-nexus'
  | 'orbital-dawn'
  | 'celestial-astrolabe'
  | 'gallery-daylight';

export interface HubThemeMeta {
  id: HubThemeId;
  name: string;
  tag: string;
  mode: 'dark' | 'light';
  swatch: [string, string, string?, string?];
  dotColor: string;
  isSpectrumDot?: boolean;
  backdrop: string;
}

export const HUB_THEMES: HubThemeMeta[] = [
  {
    id: 'knowledge-nexus',
    name: 'Knowledge Nexus',
    tag: '4-Subject Constellation · UHD Dark',
    mode: 'dark',
    swatch: ['#050814', '#22d3ee', '#10b981', '#a78bfa'],
    dotColor: '#22d3ee',
    isSpectrumDot: true,
    backdrop: '#050814',
  },
  {
    id: 'orbital-dawn',
    name: 'Orbital Dawn',
    tag: 'Planetary Horizon · UHD Dark',
    mode: 'dark',
    swatch: ['#040712', '#1d4ed8', '#22d3ee', '#fbbf24'],
    dotColor: '#fbbf24',
    backdrop: '#040712',
  },
  {
    id: 'celestial-astrolabe',
    name: 'Celestial Astrolabe',
    tag: 'Scholarly Armillary · UHD Dark',
    mode: 'dark',
    swatch: ['#060918', '#94a3b8', '#f59e0b'],
    dotColor: '#f59e0b',
    backdrop: '#060918',
  },
  {
    id: 'gallery-daylight',
    name: 'Gallery Daylight',
    tag: 'Museum Studio · Light',
    mode: 'light',
    swatch: ['#fafaf8', '#22d3ee', '#10b981', '#a78bfa'],
    dotColor: '#0ea5e9',
    backdrop: '#fafaf8',
  },
];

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

const HUB_THEME_STORAGE_KEY = 'fluxlab_hub_theme';
const HUB_LIVE_BG_STORAGE_KEY = 'fluxlab_hub_live_bg';
const DEFAULT_HUB_THEME: HubThemeId = 'knowledge-nexus';

const THEME_STORAGE_KEY = 'fluxlab_physics_theme';
const LIVE_BG_STORAGE_KEY = 'fluxlab_physics_live_bg';
const LEGACY_THEME_KEY = 'physicsCoreTheme';
const DEFAULT_THEME: PhysicsThemeId = 'solar-horizon';

function isValidHubThemeId(val: string | null): val is HubThemeId {
  return (
    val === 'knowledge-nexus' ||
    val === 'orbital-dawn' ||
    val === 'celestial-astrolabe' ||
    val === 'gallery-daylight'
  );
}

function isValidThemeId(val: string | null): val is PhysicsThemeId {
  return (
    val === 'solar-horizon' ||
    val === 'spacetime-curvature' ||
    val === 'quantum-interference' ||
    val === 'prismatic-daylight'
  );
}

function readInitialHubTheme(): HubThemeId {
  try {
    const saved = localStorage.getItem(HUB_THEME_STORAGE_KEY);
    if (isValidHubThemeId(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_HUB_THEME;
}

function readInitialHubLiveBg(): boolean {
  try {
    const saved = localStorage.getItem(HUB_LIVE_BG_STORAGE_KEY);
    if (saved === 'false' || saved === '0') return false;
    if (saved === 'true' || saved === '1') return true;
  } catch {
    // Ignore storage errors
  }
  return true;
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

export function getHubThemeMeta(id: HubThemeId): HubThemeMeta {
  return HUB_THEMES.find((t) => t.id === id) ?? HUB_THEMES[0];
}

export function getPhysicsThemeMeta(id: PhysicsThemeId): PhysicsThemeMeta {
  return PHYSICS_THEMES.find((t) => t.id === id) ?? PHYSICS_THEMES[0];
}

interface PhysicsThemeContextValue {
  /** Currently active route-scoped theme system ('hub' on '/', 'physics' everywhere else). */
  activeScope: ThemeScope;
  /** Active scope dark mode flag (drives `html.dark` automatically on route/theme changes). */
  isDark: boolean;

  // Independent Hub Theme state (persisted in fluxlab_hub_theme / fluxlab_hub_live_bg)
  hubTheme: HubThemeId;
  hubThemeMeta: HubThemeMeta;
  setHubTheme: (theme: HubThemeId) => void;
  hubLiveBg: boolean;
  setHubLiveBg: (enabled: boolean) => void;
  toggleHubLiveBg: () => void;

  // Independent Physics Theme state (persisted in fluxlab_physics_theme / fluxlab_physics_live_bg)
  physicsTheme: PhysicsThemeId;
  physicsThemeMeta: PhysicsThemeMeta;
  setPhysicsTheme: (theme: PhysicsThemeId) => void;
  physicsLiveBg: boolean;
  setPhysicsLiveBg: (enabled: boolean) => void;
  togglePhysicsLiveBg: () => void;

  // Backward-compatible Physics aliases (kept 100% intact for existing consumers)
  theme: PhysicsThemeId;
  themeMeta: PhysicsThemeMeta;
  setTheme: (theme: PhysicsThemeId) => void;
  liveBgEnabled: boolean;
  setLiveBgEnabled: (enabled: boolean) => void;
  toggleLiveBg: () => void;
}

const PhysicsThemeContext = createContext<PhysicsThemeContextValue | null>(null);

export function PhysicsThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const activeScope: ThemeScope = pathname === '/' ? 'hub' : 'physics';

  const [hubTheme, setHubThemeState] = useState<HubThemeId>(() => readInitialHubTheme());
  const [hubLiveBg, setHubLiveBgState] = useState<boolean>(() => readInitialHubLiveBg());

  const [physicsTheme, setPhysicsThemeState] = useState<PhysicsThemeId>(() =>
    readInitialTheme(),
  );
  const [physicsLiveBg, setPhysicsLiveBgState] = useState<boolean>(() =>
    readInitialLiveBg(),
  );

  const hubThemeMeta = useMemo(() => getHubThemeMeta(hubTheme), [hubTheme]);
  const physicsThemeMeta = useMemo(() => getPhysicsThemeMeta(physicsTheme), [physicsTheme]);

  const isDark =
    activeScope === 'hub'
      ? hubTheme !== 'gallery-daylight'
      : physicsTheme !== 'prismatic-daylight';

  // Automatic <html> sync on route change or theme switch in either scope
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme-scope', activeScope);
    root.setAttribute('data-hub-theme', hubTheme);
    root.setAttribute('data-physics-theme', physicsTheme);
    root.classList.toggle('dark', isDark);
  }, [activeScope, hubTheme, physicsTheme, isDark]);

  // Persist Hub theme & live motion separately
  useEffect(() => {
    try {
      localStorage.setItem(HUB_THEME_STORAGE_KEY, hubTheme);
    } catch {
      // Ignore storage errors
    }
  }, [hubTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(HUB_LIVE_BG_STORAGE_KEY, String(hubLiveBg));
    } catch {
      // Ignore storage errors
    }
  }, [hubLiveBg]);

  // Persist Physics theme & live motion separately (keeping legacy key in sync for Physics)
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, physicsTheme);
      localStorage.setItem(
        LEGACY_THEME_KEY,
        physicsTheme !== 'prismatic-daylight' ? 'dark' : 'light',
      );
    } catch {
      // Ignore storage errors
    }
  }, [physicsTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(LIVE_BG_STORAGE_KEY, String(physicsLiveBg));
    } catch {
      // Ignore storage errors
    }
  }, [physicsLiveBg]);

  const setHubTheme = useCallback((next: HubThemeId) => {
    setHubThemeState(next);
  }, []);

  const setHubLiveBg = useCallback((enabled: boolean) => {
    setHubLiveBgState(enabled);
  }, []);

  const toggleHubLiveBg = useCallback(() => {
    setHubLiveBgState((prev) => !prev);
  }, []);

  const setPhysicsTheme = useCallback((next: PhysicsThemeId) => {
    setPhysicsThemeState(next);
  }, []);

  const setPhysicsLiveBg = useCallback((enabled: boolean) => {
    setPhysicsLiveBgState(enabled);
  }, []);

  const togglePhysicsLiveBg = useCallback(() => {
    setPhysicsLiveBgState((prev) => !prev);
  }, []);

  const value = useMemo<PhysicsThemeContextValue>(
    () => ({
      activeScope,
      isDark,
      hubTheme,
      hubThemeMeta,
      setHubTheme,
      hubLiveBg,
      setHubLiveBg,
      toggleHubLiveBg,
      physicsTheme,
      physicsThemeMeta,
      setPhysicsTheme,
      physicsLiveBg,
      setPhysicsLiveBg,
      togglePhysicsLiveBg,
      // Backward-compatible aliases strictly pinned to Physics state
      theme: physicsTheme,
      themeMeta: physicsThemeMeta,
      setTheme: setPhysicsTheme,
      liveBgEnabled: physicsLiveBg,
      setLiveBgEnabled: setPhysicsLiveBg,
      toggleLiveBg: togglePhysicsLiveBg,
    }),
    [
      activeScope,
      isDark,
      hubTheme,
      hubThemeMeta,
      setHubTheme,
      hubLiveBg,
      setHubLiveBg,
      toggleHubLiveBg,
      physicsTheme,
      physicsThemeMeta,
      setPhysicsTheme,
      physicsLiveBg,
      setPhysicsLiveBg,
      togglePhysicsLiveBg,
    ],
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
