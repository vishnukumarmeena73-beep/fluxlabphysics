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

export type StudentTrackId =
  | 'all'
  | 'class9'
  | 'class10'
  | 'class11'
  | 'class12-science'
  | 'class12-economics';

export const STUDENT_TRACK_STORAGE_KEY = 'fluxlab_student_track';

export const VALID_STUDENT_TRACK_IDS: readonly StudentTrackId[] = [
  'all',
  'class9',
  'class10',
  'class11',
  'class12-science',
  'class12-economics',
] as const;

export function isValidStudentTrackId(val: string | null | undefined): val is StudentTrackId {
  if (!val) return false;
  return (VALID_STUDENT_TRACK_IDS as readonly string[]).includes(val);
}

function readTrackFromSearch(search: string): StudentTrackId | null {
  try {
    const params = new URLSearchParams(search);
    const param = params.get('track');
    return isValidStudentTrackId(param) ? param : null;
  } catch {
    return null;
  }
}

function readTrackFromStorage(): StudentTrackId | null {
  try {
    const saved = localStorage.getItem(STUDENT_TRACK_STORAGE_KEY);
    return isValidStudentTrackId(saved) ? saved : null;
  } catch {
    return null;
  }
}

function writeTrackToStorage(track: StudentTrackId): void {
  try {
    localStorage.setItem(STUDENT_TRACK_STORAGE_KEY, track);
  } catch {
    // Ignore storage errors (private mode / quota / blocked storage)
  }
}

/**
 * Deterministic initialization precedence:
 * 1. Valid `?track=<id>` query parameter (also persists to localStorage)
 * 2. Valid saved value in localStorage (`fluxlab_student_track`)
 * 3. Fallback default `'all'` (first-time visitors & Googlebot see full Home Hub)
 */
function resolveInitialStudentTrack(): StudentTrackId {
  if (typeof window !== 'undefined') {
    const fromQuery = readTrackFromSearch(window.location.search);
    if (fromQuery) {
      writeTrackToStorage(fromQuery);
      return fromQuery;
    }
  }
  const fromStorage = readTrackFromStorage();
  if (fromStorage) return fromStorage;
  return 'all';
}

function syncHomeUrlQueryParam(track: StudentTrackId): void {
  if (typeof window === 'undefined' || window.location.pathname !== '/') return;
  try {
    const url = new URL(window.location.href);
    if (track === 'all') {
      if (!url.searchParams.has('track')) return;
      url.searchParams.delete('track');
    } else {
      if (url.searchParams.get('track') === track) return;
      url.searchParams.set('track', track);
    }
    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, '', nextRelative);
  } catch {
    // Ignore history API errors in restricted environments
  }
}

export interface StudentTrackContextValue {
  track: StudentTrackId;
  setTrack: (next: StudentTrackId) => void;
  resetTrack: () => void;
}

const StudentTrackContext = createContext<StudentTrackContextValue | null>(null);

export function StudentTrackProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [track, setTrackState] = useState<StudentTrackId>(() => resolveInitialStudentTrack());

  // Sync when navigating to a deep link like `/?track=class10` via router or history
  useEffect(() => {
    const fromQuery = readTrackFromSearch(location.search);
    if (fromQuery) {
      writeTrackToStorage(fromQuery);
      setTrackState((prev) => (prev === fromQuery ? prev : fromQuery));
    }
  }, [location.pathname, location.search]);

  const setTrack = useCallback((next: StudentTrackId) => {
    setTrackState(next);
    writeTrackToStorage(next);
    syncHomeUrlQueryParam(next);
  }, []);

  const resetTrack = useCallback(() => {
    setTrack('all');
  }, [setTrack]);

  const value = useMemo<StudentTrackContextValue>(
    () => ({ track, setTrack, resetTrack }),
    [track, setTrack, resetTrack],
  );

  return (
    <StudentTrackContext.Provider value={value}>
      {children}
    </StudentTrackContext.Provider>
  );
}

export function useStudentTrack(): StudentTrackContextValue {
  const ctx = useContext(StudentTrackContext);
  if (!ctx) {
    throw new Error('useStudentTrack must be used within a StudentTrackProvider');
  }
  return ctx;
}
