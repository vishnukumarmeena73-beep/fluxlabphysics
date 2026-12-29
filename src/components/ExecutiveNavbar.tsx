import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  BookOpenCheck,
  ChevronDown,
  FlaskConical,
  Home,
  LineChart,
  Menu,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import type { HubTab } from './hub/hubCatalog';

export interface ExecutiveDesktopLeftNavProps {
  isClassesActive: boolean;
  isPracticeActive: boolean;
  isGraphsActive: boolean;
  isPyqActive: boolean;
  isRayOpticsActive: boolean;
  onOpenClasses: () => void;
  onOpenPracticeTab: () => void;
  onOpenGraphsAtlas: () => void;
  onOpenPyqBank: () => void;
  onOpenScience10PyqBank?: () => void;
  onOpenRayOpticsPractice: () => void;
}

/**
 * Left Zone nav links beside the FluxLab logo on lg+ (shown ONLY on Physics routes,
 * hidden on neutral gateway `/` and on `/study/...`):
 * Hairline vertical divider + quiet Classes link + Practice dropdown popover.
 */
export const ExecutiveDesktopLeftNav: React.FC<ExecutiveDesktopLeftNavProps> = ({
  isClassesActive,
  isPracticeActive,
  isGraphsActive,
  isPyqActive,
  isRayOpticsActive,
  onOpenClasses,
  onOpenPracticeTab,
  onOpenGraphsAtlas,
  onOpenPyqBank,
  onOpenScience10PyqBank,
  onOpenRayOpticsPractice,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [menuOpen]);

  const anyPracticeActive = isPracticeActive || isGraphsActive || isPyqActive || isRayOpticsActive;

  return (
    <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className="h-5 w-px bg-slate-300/80 dark:bg-white/15 shrink-0"
      />
      <nav aria-label="Physics sections" className="flex items-center gap-2.5 xl:gap-3.5">
        <button
          type="button"
          id="nav-classes-btn"
          onClick={onOpenClasses}
          aria-current={isClassesActive ? 'page' : undefined}
          className={`relative py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
            isClassesActive
              ? 'text-[#0c3b46] dark:text-white'
              : 'text-slate-600 dark:text-slate-300/85 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          Classes
          {isClassesActive && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-[13px] h-[2px] rounded-full bg-[#0c3b46] dark:bg-cyan-400"
            />
          )}
        </button>

        <div ref={wrapRef} className="relative">
          <button
            type="button"
            id="nav-practice-popover-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className={`relative inline-flex items-center gap-1 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              anyPracticeActive || menuOpen
                ? 'text-[#0c3b46] dark:text-white'
                : 'text-slate-600 dark:text-slate-300/85 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <span>Practice</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
            {anyPracticeActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[13px] h-[2px] rounded-full bg-[#0c3b46] dark:bg-cyan-400"
              />
            )}
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Practice and Tools menu"
              className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-[#0b1222]/95 backdrop-blur-xl shadow-2xl p-2 z-50 space-y-0.5"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenGraphsAtlas();
                }}
                className="w-full px-3 py-2.5 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <LineChart className="w-4 h-4 mt-0.5 text-cyan-600 dark:text-cyan-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Graphs Atlas</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">25+ NCERT graph plates</div>
                </div>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPyqBank();
                }}
                className="w-full px-3 py-2.5 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <BookOpenCheck className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Class 12 CBSE PYQs</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">2022–26 • Board + Quizzes</div>
                </div>
              </button>

              <Link
                to="/jee-physics"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="w-full px-3 py-2.5 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <Atom className="w-4 h-4 mt-0.5 text-sky-600 dark:text-cyan-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">JEE Main Physics PYQs</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">2017–2026 • 2,126 PYQs</div>
                </div>
              </Link>

              {onOpenScience10PyqBank && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenScience10PyqBank();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-300 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Class X Science PYQs &amp; Quiz (086)</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">13 chapters · 726 Quiz Qs</div>
                  </div>
                </button>
              )}

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenRayOpticsPractice();
                }}
                className="w-full px-3 py-2.5 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 mt-0.5 text-amber-600 dark:text-amber-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Ray Optics Practice</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">10 live ray-tracing numericals</div>
                </div>
              </button>

              <div className="my-1 border-t border-slate-200/80 dark:border-white/[0.08]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPracticeTab();
                }}
                className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-teal-700 dark:text-cyan-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                All Practice &amp; Tools →
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export interface CenterSubjectCapsuleProps {
  activePortal: 'home' | 'physics';
  onGoHome?: () => void;
  onGoPhysics?: () => void;
}

/**
 * Exact dead-center signature frosted 5-pill portal switcher capsule:
 * Home | Physics | Chemistry | Mathematics | Economics
 * CRITICAL: Chemistry, Mathematics, and Economics MUST remain native <a> links!
 * Home and Physics use React Router <Link>.
 */
export const CenterSubjectCapsule: React.FC<CenterSubjectCapsuleProps> = ({
  activePortal,
  onGoHome,
  onGoPhysics,
}) => {
  const isHomeActive = activePortal === 'home';
  const isPhysicsActive = activePortal === 'physics';

  return (
    <nav
      aria-label="Subject portals switcher"
      className="hidden lg:inline-flex items-center gap-0.5 xl:gap-1 p-1 rounded-full bg-slate-100/95 dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] whitespace-nowrap shrink-0"
    >
      <Link
        id="center-portal-home"
        to="/"
        onClick={onGoHome}
        aria-current={isHomeActive ? 'page' : undefined}
        className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap shrink-0 transition-all ${
          isHomeActive
            ? 'font-bold bg-slate-900 text-white border border-slate-900/20 shadow-xs dark:bg-white/18 dark:text-white dark:border-white/30'
            : 'font-semibold border border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/[0.08] hover:text-slate-950 dark:hover:text-white'
        }`}
      >
        <Home className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
        <span>Home</span>
      </Link>

      <Link
        id="center-portal-physics"
        to="/physics"
        onClick={onGoPhysics}
        aria-current={isPhysicsActive ? 'page' : undefined}
        className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap shrink-0 transition-all ${
          isPhysicsActive
            ? 'font-bold bg-cyan-600 text-white border border-cyan-700/20 shadow-xs dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-400/40 dark:shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]'
            : 'font-semibold border border-transparent text-slate-600 dark:text-slate-300 hover:bg-cyan-500/12 dark:hover:bg-cyan-400/15 hover:text-cyan-800 dark:hover:text-cyan-200'
        }`}
      >
        <Atom className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
        <span>Physics</span>
      </Link>

      <a
        id="center-portal-chemistry"
        href="/chemistry/"
        className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 border border-transparent text-slate-600 dark:text-slate-300 hover:bg-teal-500/12 dark:hover:bg-teal-400/15 hover:text-teal-800 dark:hover:text-teal-200 transition-all"
      >
        <FlaskConical className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
        <span>Chemistry</span>
      </a>

      <a
        id="center-portal-mathematics"
        href="/mathematics/"
        className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 border border-transparent text-slate-600 dark:text-slate-300 hover:bg-violet-500/12 dark:hover:bg-violet-400/15 hover:text-violet-800 dark:hover:text-violet-200 transition-all"
      >
        <span
          aria-hidden="true"
          className="text-[11px] font-serif italic font-bold leading-none opacity-85"
        >
          fx
        </span>
        <span>Mathematics</span>
      </a>

      <a
        id="center-portal-economics"
        href="/economics/"
        className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 border border-transparent text-slate-600 dark:text-slate-300 hover:bg-amber-500/12 dark:hover:bg-amber-400/15 hover:text-amber-800 dark:hover:text-amber-200 transition-all"
      >
        <TrendingUp className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
        <span>Economics</span>
      </a>
    </nav>
  );
};

export interface MobileSubjectStripProps {
  activePortal: 'home' | 'physics';
  onGoHome?: () => void;
  onGoPhysics?: () => void;
}

/**
 * Sleek 5-item horizontally scrollable/centered quick-switcher strip below top row on < 1024px:
 * Home · Physics · Chemistry · Math · Economics
 * CRITICAL: Chemistry, Mathematics, and Economics MUST remain native <a> links!
 */
export const MobileSubjectStrip: React.FC<MobileSubjectStripProps> = ({
  activePortal,
  onGoHome,
  onGoPhysics,
}) => {
  const isHomeActive = activePortal === 'home';
  const isPhysicsActive = activePortal === 'physics';

  return (
    <div className="lg:hidden border-t border-slate-200/70 dark:border-white/[0.07] px-2.5 py-1.5 flex justify-center overflow-x-auto no-scrollbar">
      <nav
        aria-label="Mobile subject portals"
        className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-slate-100/85 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.09] shrink-0"
      >
        <Link
          to="/"
          onClick={onGoHome}
          aria-current={isHomeActive ? 'page' : undefined}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap shrink-0 transition-colors ${
            isHomeActive
              ? 'font-bold bg-slate-900 text-white dark:bg-white/18 dark:text-white border border-slate-900/20 dark:border-white/30'
              : 'font-semibold text-slate-600 dark:text-slate-300'
          }`}
        >
          <span>Home</span>
        </Link>
        <Link
          to="/physics"
          onClick={onGoPhysics}
          aria-current={isPhysicsActive ? 'page' : undefined}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap shrink-0 transition-colors ${
            isPhysicsActive
              ? 'font-bold bg-cyan-600 text-white border border-cyan-700/20 dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-400/40'
              : 'font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-800 dark:hover:text-cyan-200'
          }`}
        >
          <span>Physics</span>
        </Link>
        <a
          href="/chemistry/"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 text-slate-600 dark:text-slate-300 hover:text-teal-800 dark:hover:text-teal-200"
        >
          <span>Chemistry</span>
        </a>
        <a
          href="/mathematics/"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 text-slate-600 dark:text-slate-300 hover:text-violet-800 dark:hover:text-violet-200"
        >
          <span>Math</span>
        </a>
        <a
          href="/economics/"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 text-slate-600 dark:text-slate-300 hover:text-amber-800 dark:hover:text-amber-200"
        >
          <span>Economics</span>
        </a>
      </nav>
    </div>
  );
};

export interface MobileQuickMenuProps {
  onOpenTab: (tab: HubTab) => void;
  onOpenGraphsAtlas: () => void;
  onOpenPyqBank: () => void;
  onOpenScience10PyqBank?: () => void;
  onOpenRayOpticsPractice: () => void;
  isClass12Study?: boolean;
  onOpenTop25?: () => void;
  activeChapterPyqSlug?: string | null;
  onOpenChapterPyq?: (slug: string) => void;
}

export const MobileQuickMenu: React.FC<MobileQuickMenuProps> = ({
  onOpenTab,
  onOpenGraphsAtlas,
  onOpenPyqBank,
  onOpenScience10PyqBank,
  onOpenRayOpticsPractice,
  isClass12Study,
  onOpenTop25,
  activeChapterPyqSlug,
  onOpenChapterPyq,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative lg:hidden">
      <button
        type="button"
        id="mobile-quick-menu-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open Classes and Practice menu"
        className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-slate-200/90 dark:border-white/[0.12] bg-slate-50/90 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
      >
        {open ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-60 rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-[#0b1222]/95 backdrop-blur-xl shadow-2xl p-2 z-50 space-y-0.5"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenTab('classes');
            }}
            className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            Physics Classes (IX–XII)
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenTab('practice');
            }}
            className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            Physics Practice &amp; Tools
          </button>
          <div className="my-1 border-t border-slate-200/80 dark:border-white/[0.08]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenGraphsAtlas();
            }}
            className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            Graphs Atlas
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenPyqBank();
            }}
            className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            Class 12 CBSE PYQs
          </button>
          <Link
            to="/jee-physics"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
          >
            JEE Main PYQs (2,126 Qs)
          </Link>
          {onOpenScience10PyqBank && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onOpenScience10PyqBank();
              }}
              className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
            >
              Class X Science PYQs &amp; Quiz (086)
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenRayOpticsPractice();
            }}
            className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            Ray Optics Practice
          </button>
          {isClass12Study && (
            <>
              <div className="my-1 border-t border-slate-200/80 dark:border-white/[0.08]" />
              {activeChapterPyqSlug && onOpenChapterPyq && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    onOpenChapterPyq(activeChapterPyqSlug);
                  }}
                  className="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Chapter PYQs ↗
                </button>
              )}
              {onOpenTop25 && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    onOpenTop25();
                  }}
                  className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  ⚡ Top 25 Derivations
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
