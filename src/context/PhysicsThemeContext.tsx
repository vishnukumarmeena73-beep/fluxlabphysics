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

export type StudyThemeId =
  | 'warm-paper'
  | 'sage-mist'
  | 'slate-dusk'
  | 'warm-night';

// Keep exported type aliases intact so no external consumer breaks.
export type HubThemeId = StudyThemeId;
export type PhysicsThemeId = StudyThemeId;

export interface StudyThemeMeta {
  id: StudyThemeId;
  name: string;
  tag: string;
  mode: 'dark' | 'light';
  /** Flat calm swatch stops: [pageBg, cardSurface, accent] */
  swatch: [string, string, string];
  dotColor: string;
  backdrop: string;
  surface: string;
  panel: string;
  ink: string;
  inkMuted: string;
  border: string;
  accent: string;
}

export type HubThemeMeta = StudyThemeMeta;
export type PhysicsThemeMeta = StudyThemeMeta;

export const STUDY_THEMES: StudyThemeMeta[] = [
  {
    id: 'warm-paper',
    name: 'Warm Paper',
    tag: 'Light · Daytime Study',
    mode: 'light',
    swatch: ['#FAF8F4', '#FFFFFF', '#0F766E'],
    dotColor: '#0F766E',
    backdrop: '#FAF8F4',
    surface: '#FFFFFF',
    panel: '#F3EFE7',
    ink: '#1E293B',
    inkMuted: '#475569',
    border: '#E5E0D5',
    accent: '#0F766E',
  },
  {
    id: 'sage-mist',
    name: 'Sage Mist',
    tag: 'Soft Light · Extended Reading',
    mode: 'light',
    swatch: ['#F3F7F4', '#FFFFFF', '#15803D'],
    dotColor: '#15803D',
    backdrop: '#F3F7F4',
    surface: '#FFFFFF',
    panel: '#E9F0EC',
    ink: '#1A2E25',
    inkMuted: '#466055',
    border: '#D6E2DB',
    accent: '#15803D',
  },
  {
    id: 'slate-dusk',
    name: 'Slate Dusk',
    tag: 'Calm Dark · Low Eye Strain',
    mode: 'dark',
    swatch: ['#14181F', '#1C222C', '#2DD4BF'],
    dotColor: '#2DD4BF',
    backdrop: '#14181F',
    surface: '#1C222C',
    panel: '#232B38',
    ink: '#E2E8F0',
    inkMuted: '#94A3B8',
    border: '#2C3545',
    accent: '#2DD4BF',
  },
  {
    id: 'warm-night',
    name: 'Warm Night',
    tag: 'Sepia Dark · Low Blue Light',
    mode: 'dark',
    swatch: ['#171513', '#211E1B', '#E5A952'],
    dotColor: '#E5A952',
    backdrop: '#171513',
    surface: '#211E1B',
    panel: '#2A2622',
    ink: '#EAE3D5',
    inkMuted: '#A89F91',
    border: '#36312B',
    accent: '#E5A952',
  },
];

export const HUB_THEMES: HubThemeMeta[] = STUDY_THEMES;
export const PHYSICS_THEMES: PhysicsThemeMeta[] = STUDY_THEMES;

const HUB_THEME_STORAGE_KEY = 'fluxlab_hub_theme';
const THEME_STORAGE_KEY = 'fluxlab_physics_theme';
const LEGACY_THEME_KEY = 'physicsCoreTheme';
const DEFAULT_THEME: StudyThemeId = 'slate-dusk';

const LEGACY_THEME_MAP: Record<string, StudyThemeId> = {
  // New IDs pass through untouched
  'warm-paper': 'warm-paper',
  'sage-mist': 'sage-mist',
  'slate-dusk': 'slate-dusk',
  'warm-night': 'warm-night',
  // Old Hub theme IDs -> calm static equivalents
  'gallery-daylight': 'warm-paper',
  'knowledge-nexus': 'slate-dusk',
  'orbital-dawn': 'slate-dusk',
  'celestial-astrolabe': 'slate-dusk',
  // Old Physics theme IDs -> calm static equivalents
  'prismatic-daylight': 'warm-paper',
  'solar-horizon': 'slate-dusk',
  'spacetime-curvature': 'slate-dusk',
  'quantum-interference': 'slate-dusk',
  // Generic light/dark tokens
  light: 'warm-paper',
  dark: 'slate-dusk',
};

function migrateThemeId(val: string | null): StudyThemeId | null {
  if (!val) return null;
  return LEGACY_THEME_MAP[val] ?? null;
}

function readInitialHubTheme(): HubThemeId {
  try {
    const saved = migrateThemeId(localStorage.getItem(HUB_THEME_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME;
}

function readInitialPhysicsTheme(): PhysicsThemeId {
  try {
    const saved = migrateThemeId(localStorage.getItem(THEME_STORAGE_KEY));
    if (saved) return saved;

    const legacy = migrateThemeId(localStorage.getItem(LEGACY_THEME_KEY));
    if (legacy) return legacy;
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME;
}

export function getStudyThemeMeta(id: StudyThemeId): StudyThemeMeta {
  return STUDY_THEMES.find((t) => t.id === id) ?? STUDY_THEMES[2];
}

export function getHubThemeMeta(id: HubThemeId): HubThemeMeta {
  return getStudyThemeMeta(id);
}

export function getPhysicsThemeMeta(id: PhysicsThemeId): PhysicsThemeMeta {
  return getStudyThemeMeta(id);
}

function isDarkTheme(id: StudyThemeId): boolean {
  return id === 'slate-dusk' || id === 'warm-night';
}

interface PhysicsThemeContextValue {
  /** Currently active route-scoped theme system ('hub' on '/', 'physics' everywhere else). */
  activeScope: ThemeScope;
  /** Active scope dark mode flag (drives `html.dark` automatically on route/theme changes). */
  isDark: boolean;

  // Independent Hub Theme state (persisted in fluxlab_hub_theme)
  hubTheme: HubThemeId;
  hubThemeMeta: HubThemeMeta;
  setHubTheme: (theme: HubThemeId) => void;
  hubLiveBg: boolean;
  setHubLiveBg: (enabled: boolean) => void;
  toggleHubLiveBg: () => void;

  // Independent Physics Theme state (persisted in fluxlab_physics_theme)
  physicsTheme: PhysicsThemeId;
  physicsThemeMeta: PhysicsThemeMeta;
  setPhysicsTheme: (theme: PhysicsThemeId) => void;
  physicsLiveBg: boolean;
  setPhysicsLiveBg: (enabled: boolean) => void;
  togglePhysicsLiveBg: () => void;

  // Backward-compatible Physics aliases
  theme: PhysicsThemeId;
  themeMeta: PhysicsThemeMeta;
  setTheme: (theme: PhysicsThemeId) => void;
  liveBgEnabled: boolean;
  setLiveBgEnabled: (enabled: boolean) => void;
  toggleLiveBg: () => void;
}

const noopBool = () => {};
const noopToggle = () => {};

const PhysicsThemeContext = createContext<PhysicsThemeContextValue | null>(null);

export function PhysicsThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const activeScope: ThemeScope = pathname === '/' ? 'hub' : 'physics';

  const [hubTheme, setHubThemeState] = useState<HubThemeId>(() => readInitialHubTheme());
  const [physicsTheme, setPhysicsThemeState] = useState<PhysicsThemeId>(() =>
    readInitialPhysicsTheme(),
  );

  const hubThemeMeta = useMemo(() => getStudyThemeMeta(hubTheme), [hubTheme]);
  const physicsThemeMeta = useMemo(() => getStudyThemeMeta(physicsTheme), [physicsTheme]);

  const activeTheme = activeScope === 'hub' ? hubTheme : physicsTheme;
  const isDark = isDarkTheme(activeTheme);

  // Sync <html> attributes and dark class on route change or theme switch
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme-scope', activeScope);
    root.setAttribute('data-hub-theme', hubTheme);
    root.setAttribute('data-physics-theme', physicsTheme);
    root.setAttribute('data-study-theme', activeTheme);
    root.classList.toggle('dark', isDark);
  }, [activeScope, hubTheme, physicsTheme, activeTheme, isDark]);

  // Persist migrated/selected Hub theme
  useEffect(() => {
    try {
      localStorage.setItem(HUB_THEME_STORAGE_KEY, hubTheme);
    } catch {
      // Ignore storage errors
    }
  }, [hubTheme]);

  // Persist migrated/selected Physics theme (keeping legacy light/dark token in sync)
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, physicsTheme);
      localStorage.setItem(LEGACY_THEME_KEY, isDarkTheme(physicsTheme) ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [physicsTheme]);

  const setHubTheme = useCallback((next: HubThemeId) => {
    setHubThemeState(next);
  }, []);

  const setPhysicsTheme = useCallback((next: PhysicsThemeId) => {
    setPhysicsThemeState(next);
  }, []);

  const value = useMemo<PhysicsThemeContextValue>(
    () => ({
      activeScope,
      isDark,
      hubTheme,
      hubThemeMeta,
      setHubTheme,
      // All themes are intentionally 100% static
      hubLiveBg: false,
      setHubLiveBg: noopBool,
      toggleHubLiveBg: noopToggle,
      physicsTheme,
      physicsThemeMeta,
      setPhysicsTheme,
      physicsLiveBg: false,
      setPhysicsLiveBg: noopBool,
      togglePhysicsLiveBg: noopToggle,
      theme: physicsTheme,
      themeMeta: physicsThemeMeta,
      setTheme: setPhysicsTheme,
      liveBgEnabled: false,
      setLiveBgEnabled: noopBool,
      toggleLiveBg: noopToggle,
    }),
    [
      activeScope,
      isDark,
      hubTheme,
      hubThemeMeta,
      setHubTheme,
      physicsTheme,
      physicsThemeMeta,
      setPhysicsTheme,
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
