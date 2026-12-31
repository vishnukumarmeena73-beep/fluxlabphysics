import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flag,
  History,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  JEE_CBT_SUBJECTS,
  JEE_CBT_SUBJECT_ORDER,
  fetchJeeCbtManifest,
  generateJeeCbtPaper,
  renderCbtQuestionHtml,
  resolveCbtOptionValue,
  type GeneratedCbtPaper,
  type JeeCbtManifest,
  type JeeCbtMode,
  type JeeCbtQuestion,
  type JeeCbtSubjectId,
  type JeeCbtYearFilter,
} from '../utils/jeeCbtLoader';
import { formatJeeShiftBadge, renderJeePhysicsMath } from '../utils/jeePhysicsMath';
import {
  appendCbtHistory,
  clearPersistedSession,
  countStatuses,
  createEmptyResponse,
  evaluateCbtExam,
  formatDurationCompact,
  formatNtaCountdown,
  loadCbtHistory,
  loadPersistedSession,
  savePersistedSession,
  type CbtHistoryEntry,
  type ExamScorecard,
  type NtaQuestionStatus,
  type PersistedCbtSession,
  type QuestionResponseState,
} from '../components/jee-cbt/cbtTypes';
import { NtaStatusShape } from '../components/jee-cbt/NtaCbtShapes';
import { NtaNumericKeypad } from '../components/jee-cbt/NtaNumericKeypad';
import { CbtScorecardView } from '../components/jee-cbt/CbtScorecardView';

type PagePhase = 'setup' | 'exam' | 'result';

const TOPIC_COUNT_OPTIONS: ReadonlyArray<{ count: 10 | 15 | 20 | 25; minutes: number }> = [
  { count: 10, minutes: 24 },
  { count: 15, minutes: 36 },
  { count: 20, minutes: 48 },
  { count: 25, minutes: 60 },
];

const SPECIFIC_YEARS = ['2026', '2025', '2024', '2023', '2022', '2019', '2018', '2017'];

function parseModeParam(raw: string | null): JeeCbtMode {
  const val = (raw ?? '').trim().toLowerCase();
  if (val === 'subject') return 'subject';
  if (val === 'topic') return 'topic';
  return 'full';
}

function parseSubjectParam(raw: string | null): JeeCbtSubjectId {
  const val = (raw ?? '').trim().toLowerCase();
  if (val === 'chemistry' || val === 'chem') return 'chemistry';
  if (val === 'mathematics' || val === 'math' || val === 'maths') return 'mathematics';
  return 'physics';
}

export const JeeCbtTestPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  // Page phase
  const [phase, setPhase] = useState<PagePhase>('setup');

  // Setup screen state (honors ?mode=...&subject=...)
  const [mode, setMode] = useState<JeeCbtMode>(() => parseModeParam(searchParams.get('mode')));
  const [setupSubject, setSetupSubject] = useState<JeeCbtSubjectId>(() =>
    parseSubjectParam(searchParams.get('subject')),
  );
  const [topicCount, setTopicCount] = useState<10 | 15 | 20 | 25>(15);
  const [activeSyllabusOnly, setActiveSyllabusOnly] = useState(true);
  const [yearFilter, setYearFilter] = useState<JeeCbtYearFilter>('all');
  const [selectedChapterFiles, setSelectedChapterFiles] = useState<string[]>([]);
  const [chapterSearch, setChapterSearch] = useState('');

  // Manifests cache in state for setup UI
  const [manifests, setManifests] = useState<Partial<Record<JeeCbtSubjectId, JeeCbtManifest>>>({});
  const [manifestErrors, setManifestErrors] = useState<Partial<Record<JeeCbtSubjectId, string>>>({});
  const [manifestLoading, setManifestLoading] = useState<boolean>(false);

  // Generation loading / errors
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState<{ label: string; pct: number }>({
    label: 'Preparing test paper…',
    pct: 0,
  });
  const [genError, setGenError] = useState<string | null>(null);

  // Resume / History
  const [savedSession, setSavedSession] = useState<PersistedCbtSession | null>(() =>
    loadPersistedSession(),
  );
  const [history, setHistory] = useState<CbtHistoryEntry[]>(() => loadCbtHistory());

  // Active Exam state
  const [paper, setPaper] = useState<GeneratedCbtPaper | null>(null);
  const [responses, setResponses] = useState<Record<string, QuestionResponseState>>({});
  const [activeSubject, setActiveSubject] = useState<JeeCbtSubjectId>('physics');
  const [activeIndex, setActiveIndex] = useState(0);
  const [draftAnswer, setDraftAnswer] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [startedAt, setStartedAt] = useState(0);

  // Post-submit Scorecard state
  const [scorecard, setScorecard] = useState<ExamScorecard | null>(null);

  // UI helpers
  const [katexReadyTick, setKatexReadyTick] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Wrong answer key or typo');
  const [reportNotes, setReportNotes] = useState('');
  const [reportCopied, setReportCopied] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Refs for timer auto-submit so interval always sees fresh state
  const paperRef = useRef<GeneratedCbtPaper | null>(null);
  const responsesRef = useRef<Record<string, QuestionResponseState>>({});
  const activeSubjectRef = useRef<JeeCbtSubjectId>('physics');
  const activeIndexRef = useRef<number>(0);
  const remainingRef = useRef<number>(0);
  const startedAtRef = useRef<number>(0);
  const phaseRef = useRef<PagePhase>('setup');
  const finalizedRef = useRef<boolean>(false);

  paperRef.current = paper;
  responsesRef.current = responses;
  activeSubjectRef.current = activeSubject;
  activeIndexRef.current = activeIndex;
  remainingRef.current = remainingSeconds;
  startedAtRef.current = startedAt;
  phaseRef.current = phase;

  // Poll briefly for CDN KaTeX if still loading on initial hard refresh
  useEffect(() => {
    if (typeof window === 'undefined' || window.katex) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (window.katex) {
        setKatexReadyTick((t) => t + 1);
        window.clearInterval(timer);
      } else if (tries >= 35) {
        window.clearInterval(timer);
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, []);

  // Load manifests for all 3 subjects gracefully (never crash if one is unreachable)
  useEffect(() => {
    let cancelled = false;
    setManifestLoading(true);
    Promise.allSettled(
      JEE_CBT_SUBJECT_ORDER.map((sid) => fetchJeeCbtManifest(sid)),
    ).then((results) => {
      if (cancelled) return;
      const nextManifests: Partial<Record<JeeCbtSubjectId, JeeCbtManifest>> = {};
      const nextErrors: Partial<Record<JeeCbtSubjectId, string>> = {};
      results.forEach((res, idx) => {
        const sid = JEE_CBT_SUBJECT_ORDER[idx];
        if (res.status === 'fulfilled') {
          nextManifests[sid] = res.value;
        } else {
          nextErrors[sid] =
            res.reason instanceof Error ? res.reason.message : 'Unavailable right now';
        }
      });
      setManifests(nextManifests);
      setManifestErrors(nextErrors);
      setManifestLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Clear selected chapters when switching subject in setup mode
  useEffect(() => {
    setSelectedChapterFiles([]);
    setChapterSearch('');
  }, [setupSubject]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedImage) setZoomedImage(null);
        else if (reportModalOpen) setReportModalOpen(false);
        else if (submitModalOpen) setSubmitModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImage, reportModalOpen, submitModalOpen]);

  // Active question list & item
  const currentSubjectQuestions = useMemo(
    () => (paper ? (paper.questionsBySubject[activeSubject] ?? []) : []),
    [paper, activeSubject],
  );
  const currentQuestion: JeeCbtQuestion | null =
    currentSubjectQuestions[activeIndex] ?? null;

  // Keep draftAnswer aligned whenever the user moves to a different question
  useEffect(() => {
    if (phase !== 'exam' || !currentQuestion) return;
    setDraftAnswer(responsesRef.current[currentQuestion.uid]?.answer ?? '');
  }, [phase, currentQuestion?.uid]);

  // Finalize & evaluate exam
  const finalizeExam = useCallback(() => {
    if (finalizedRef.current) return;
    const activePaper = paperRef.current;
    if (!activePaper) return;
    finalizedRef.current = true;

    const finalResponses = responsesRef.current;
    const timeTaken = Math.max(
      0,
      Math.min(activePaper.durationSeconds, activePaper.durationSeconds - remainingRef.current),
    );
    const result = evaluateCbtExam(activePaper, finalResponses, timeTaken);

    clearPersistedSession();
    setSavedSession(null);
    setSubmitModalOpen(false);
    setReportModalOpen(false);
    setMobilePaletteOpen(false);

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    const historyEntry: CbtHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: activePaper.title,
      mode: activePaper.mode,
      subjects: activePaper.subjects,
      totalQuestions: result.totalQuestions,
      totalMarks: result.totalMarks,
      score: result.score,
      correct: result.correct,
      incorrect: result.incorrect,
      unattempted: result.unattempted,
      accuracyPct: result.accuracyPct,
      timeTakenSeconds: timeTaken,
      durationSeconds: activePaper.durationSeconds,
      completedAt: Date.now(),
    };
    const nextHistory = appendCbtHistory(historyEntry);
    setHistory(nextHistory);
    setScorecard(result);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Live 1-second countdown + per-question active time tracking + localStorage auto-save
  useEffect(() => {
    if (phase !== 'exam' || !paper) return;
    const interval = window.setInterval(() => {
      // Increment active question's time spent
      const subQs = paperRef.current?.questionsBySubject[activeSubjectRef.current] ?? [];
      const activeQ = subQs[activeIndexRef.current];
      if (activeQ) {
        setResponses((prev) => {
          const cur = prev[activeQ.uid] ?? createEmptyResponse();
          const next = {
            ...prev,
            [activeQ.uid]: {
              ...cur,
              timeSpentSeconds: cur.timeSpentSeconds + 1,
            },
          };
          responsesRef.current = next;
          return next;
        });
      }

      setRemainingSeconds((prev) => {
        const nextVal = Math.max(0, prev - 1);
        remainingRef.current = nextVal;
        if (nextVal === 0) {
          window.setTimeout(() => finalizeExam(), 0);
        }
        return nextVal;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [phase, paper, finalizeExam]);

  // Auto-save session to localStorage every 5 seconds while in exam (and immediately on actions)
  const persistNow = useCallback(
    (
      nextResponses?: Record<string, QuestionResponseState>,
      nextSubject?: JeeCbtSubjectId,
      nextIndex?: number,
      nextRemaining?: number,
    ) => {
      const p = paperRef.current;
      if (!p || phaseRef.current !== 'exam' || finalizedRef.current) return;
      savePersistedSession({
        version: 1,
        paper: p,
        responses: nextResponses ?? responsesRef.current,
        activeSubject: nextSubject ?? activeSubjectRef.current,
        activeIndex: nextIndex ?? activeIndexRef.current,
        remainingSeconds: nextRemaining ?? remainingRef.current,
        startedAt: startedAtRef.current,
        savedAt: Date.now(),
      });
    },
    [],
  );

  useEffect(() => {
    if (phase !== 'exam') return;
    const saver = window.setInterval(() => persistNow(), 5000);
    return () => window.clearInterval(saver);
  }, [phase, persistNow]);

  // Helper to mark a question as visited (not_attempted) if currently not_viewed
  const markVisitedIfNeeded = useCallback(
    (
      base: Record<string, QuestionResponseState>,
      uid: string,
    ): Record<string, QuestionResponseState> => {
      const existing = base[uid] ?? createEmptyResponse();
      if (existing.status === 'not_viewed') {
        return {
          ...base,
          [uid]: { ...existing, status: 'not_attempted' },
        };
      }
      return base;
    },
    [],
  );

  // Start a freshly generated paper
  const launchPaper = useCallback((generated: GeneratedCbtPaper) => {
    finalizedRef.current = false;
    const firstSubject = generated.subjects[0];
    const initResponses: Record<string, QuestionResponseState> = {};

    for (const sid of generated.subjects) {
      for (const q of generated.questionsBySubject[sid] ?? []) {
        initResponses[q.uid] = createEmptyResponse();
      }
    }

    const firstQ = (generated.questionsBySubject[firstSubject] ?? [])[0];
    if (firstQ) {
      initResponses[firstQ.uid] = {
        ...initResponses[firstQ.uid],
        status: 'not_attempted',
      };
    }

    const now = Date.now();
    setPaper(generated);
    setResponses(initResponses);
    setActiveSubject(firstSubject);
    setActiveIndex(0);
    setDraftAnswer('');
    setRemainingSeconds(generated.durationSeconds);
    setStartedAt(now);
    setScorecard(null);
    setSubmitModalOpen(false);
    setReportModalOpen(false);
    setMobilePaletteOpen(false);
    setPhase('exam');

    savePersistedSession({
      version: 1,
      paper: generated,
      responses: initResponses,
      activeSubject: firstSubject,
      activeIndex: 0,
      remainingSeconds: generated.durationSeconds,
      startedAt: now,
      savedAt: now,
    });
  }, []);

  const handleStartTest = async () => {
    setGenError(null);
    setGenerating(true);
    setGenProgress({ label: 'Initializing test engine…', pct: 5 });
    try {
      const generated = await generateJeeCbtPaper({
        mode,
        subject: setupSubject,
        selectedChapterFiles,
        topicQuestionCount: topicCount,
        activeSyllabusOnly,
        yearFilter,
        onProgress: (label, pct) => setGenProgress({ label, pct }),
      });
      launchPaper(generated);
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : 'Unable to generate mock test. Please try again.',
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleResumeSession = () => {
    if (!savedSession) return;
    finalizedRef.current = false;
    setPaper(savedSession.paper);
    setResponses(savedSession.responses);
    setActiveSubject(savedSession.activeSubject);
    setActiveIndex(savedSession.activeIndex);
    const curQ = (savedSession.paper.questionsBySubject[savedSession.activeSubject] ?? [])[
      savedSession.activeIndex
    ];
    setDraftAnswer(curQ ? (savedSession.responses[curQ.uid]?.answer ?? '') : '');
    setRemainingSeconds(Math.max(1, savedSession.remainingSeconds));
    setStartedAt(savedSession.startedAt);
    setScorecard(null);
    setPhase('exam');
  };

  const handleDiscardSession = () => {
    clearPersistedSession();
    setSavedSession(null);
  };

  // Navigation helper (moves to target subject & question index)
  const navigateTo = useCallback(
    (targetSubject: JeeCbtSubjectId, targetIdx: number, baseResponses?: Record<string, QuestionResponseState>) => {
      if (!paper) return;
      const list = paper.questionsBySubject[targetSubject] ?? [];
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const targetQ = list[targetIdx];
      const nextMap = markVisitedIfNeeded(baseResponses ?? responsesRef.current, targetQ.uid);
      setResponses(nextMap);
      responsesRef.current = nextMap;
      setActiveSubject(targetSubject);
      activeSubjectRef.current = targetSubject;
      setActiveIndex(targetIdx);
      activeIndexRef.current = targetIdx;
      setDraftAnswer(nextMap[targetQ.uid]?.answer ?? '');
      persistNow(nextMap, targetSubject, targetIdx);
    },
    [paper, markVisitedIfNeeded, persistNow],
  );

  const advanceNext = useCallback(
    (updatedResponses: Record<string, QuestionResponseState>) => {
      if (!paper) return;
      const list = paper.questionsBySubject[activeSubject] ?? [];
      if (activeIndex < list.length - 1) {
        navigateTo(activeSubject, activeIndex + 1, updatedResponses);
        return;
      }
      // Cross into next subject if available
      const subPos = paper.subjects.indexOf(activeSubject);
      if (subPos >= 0 && subPos < paper.subjects.length - 1) {
        const nextSub = paper.subjects[subPos + 1];
        navigateTo(nextSub, 0, updatedResponses);
      } else {
        // Already on last question of last subject — persist & stay put
        setResponses(updatedResponses);
        responsesRef.current = updatedResponses;
        persistNow(updatedResponses);
      }
    },
    [paper, activeSubject, activeIndex, navigateTo, persistNow],
  );

  const goPrevious = useCallback(() => {
    if (!paper) return;
    if (activeIndex > 0) {
      navigateTo(activeSubject, activeIndex - 1);
      return;
    }
    const subPos = paper.subjects.indexOf(activeSubject);
    if (subPos > 0) {
      const prevSub = paper.subjects[subPos - 1];
      const prevLen = (paper.questionsBySubject[prevSub] ?? []).length;
      if (prevLen > 0) navigateTo(prevSub, prevLen - 1);
    }
  }, [paper, activeSubject, activeIndex, navigateTo]);

  // Exact NTA 5-state action buttons
  const handleSaveAndNext = () => {
    if (!currentQuestion) return;
    const trimmed = draftAnswer.trim();
    const cur = responses[currentQuestion.uid] ?? createEmptyResponse();
    const nextStatus: NtaQuestionStatus = trimmed ? 'attempted' : 'not_attempted';
    const nextMap = {
      ...responses,
      [currentQuestion.uid]: {
        ...cur,
        answer: trimmed,
        status: nextStatus,
      },
    };
    advanceNext(nextMap);
  };

  const handleClear = () => {
    if (!currentQuestion) return;
    setDraftAnswer('');
    const cur = responses[currentQuestion.uid] ?? createEmptyResponse();
    const nextMap = {
      ...responses,
      [currentQuestion.uid]: {
        ...cur,
        answer: '',
        status: 'not_attempted' as NtaQuestionStatus,
      },
    };
    setResponses(nextMap);
    responsesRef.current = nextMap;
    persistNow(nextMap);
  };

  const handleSaveAndMarkForReview = () => {
    if (!currentQuestion) return;
    const trimmed = draftAnswer.trim();
    const cur = responses[currentQuestion.uid] ?? createEmptyResponse();
    const nextStatus: NtaQuestionStatus = trimmed ? 'answered_marked' : 'marked';
    const nextMap = {
      ...responses,
      [currentQuestion.uid]: {
        ...cur,
        answer: trimmed,
        status: nextStatus,
      },
    };
    advanceNext(nextMap);
  };

  const handleMarkForReviewAndNext = () => {
    if (!currentQuestion) return;
    const trimmed = draftAnswer.trim();
    const cur = responses[currentQuestion.uid] ?? createEmptyResponse();
    const hasSavedOrDraft = trimmed.length > 0;
    const nextStatus: NtaQuestionStatus = hasSavedOrDraft ? 'answered_marked' : 'marked';
    const nextMap = {
      ...responses,
      [currentQuestion.uid]: {
        ...cur,
        answer: hasSavedOrDraft ? trimmed : cur.answer,
        status: nextStatus,
      },
    };
    advanceNext(nextMap);
  };

  const handleToggleBookmark = () => {
    if (!currentQuestion) return;
    const cur = responses[currentQuestion.uid] ?? createEmptyResponse();
    const nextMap = {
      ...responses,
      [currentQuestion.uid]: {
        ...cur,
        bookmarked: !cur.bookmarked,
      },
    };
    setResponses(nextMap);
    responsesRef.current = nextMap;
    persistNow(nextMap);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Pre-rendered KaTeX stem & options for current question
  const currentStemHtml = useMemo(
    () => (currentQuestion ? renderCbtQuestionHtml(currentQuestion.question_text) : ''),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentQuestion?.uid, currentQuestion?.question_text, katexReadyTick],
  );

  const currentOptionEntries = useMemo(() => {
    if (!currentQuestion || !currentQuestion.options) return [];
    const order = ['A', 'B', 'C', 'D', 'E'];
    return Object.entries(currentQuestion.options).sort(([a], [b]) => {
      const ia = order.indexOf(a.toUpperCase());
      const ib = order.indexOf(b.toUpperCase());
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [currentQuestion]);

  // Live NTA status counts for active subject
  const activeSubjectCounts = useMemo(
    () => countStatuses(currentSubjectQuestions, responses),
    [currentSubjectQuestions, responses],
  );

  // Split Section A & B for palette grouping
  const paletteSectionA = useMemo(
    () =>
      currentSubjectQuestions
        .map((q, idx) => ({ q, idx }))
        .filter((x) => x.q.section === 'A'),
    [currentSubjectQuestions],
  );
  const paletteSectionB = useMemo(
    () =>
      currentSubjectQuestions
        .map((q, idx) => ({ q, idx }))
        .filter((x) => x.q.section === 'B'),
    [currentSubjectQuestions],
  );

  const isFirstGlobalQuestion =
    paper !== null &&
    paper.subjects.indexOf(activeSubject) === 0 &&
    activeIndex === 0;
  const isLastGlobalQuestion =
    paper !== null &&
    paper.subjects.indexOf(activeSubject) === paper.subjects.length - 1 &&
    activeIndex === currentSubjectQuestions.length - 1;

  // Report modal helpers
  const reportText = currentQuestion
    ? `Issue: ${reportReason}\nSubject: ${JEE_CBT_SUBJECTS[currentQuestion.subject].label}\nQuestion ID: ${currentQuestion.id}\nYear/Shift: ${formatJeeShiftBadge(currentQuestion.year, currentQuestion.session, currentQuestion.shift)}\nNotes: ${reportNotes || '(none)'}`
    : '';

  const copyReportText = () => {
    navigator.clipboard?.writeText(reportText).then(() => {
      setReportCopied(true);
      window.setTimeout(() => setReportCopied(false), 1800);
    });
  };

  // Setup chapter list filtered by search
  const activeSetupManifest = manifests[setupSubject];
  const filteredSetupChapters = useMemo(() => {
    const list = activeSetupManifest?.chapters ?? [];
    const q = chapterSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((c) => c.chapter.toLowerCase().includes(q));
  }, [activeSetupManifest, chapterSearch]);

  const toggleChapterSelection = (file: string) => {
    setSelectedChapterFiles((prev) =>
      prev.includes(file) ? prev.filter((f) => f !== file) : [...prev, file],
    );
  };

  // Global lightbox modal shared across exam & scorecard phases
  const zoomModal = zoomedImage && (
    <div
      className="fixed inset-0 z-[140] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setZoomedImage(null)}
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged diagram"
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-2xl p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setZoomedImage(null)}
          aria-label="Close diagram preview"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900 text-white inline-flex items-center justify-center hover:bg-slate-700 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
        <img
          src={zoomedImage.src}
          alt={zoomedImage.alt}
          className="w-full max-h-[80vh] object-contain mx-auto"
        />
      </div>
    </div>
  );

  /* ========================================================================
     PHASE 3: POST-SUBMIT SCORECARD & WORKED SOLUTION REVIEW
     ======================================================================== */
  if (phase === 'result' && paper && scorecard) {
    return (
      <>
        <CbtScorecardView
          paper={paper}
          scorecard={scorecard}
          katexReadyTick={katexReadyTick}
          onBackToSetup={() => {
            setPhase('setup');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRetakeNew={() => {
            setPhase('setup');
            window.setTimeout(() => {
              handleStartTest();
            }, 0);
          }}
          onZoomImage={(src, alt) => setZoomedImage({ src, alt })}
        />
        {zoomModal}
      </>
    );
  }

  /* ========================================================================
     PHASE 2: LIVE DISTRACTION-FREE NTA CBT EXAM SCREEN
     ======================================================================== */
  if (phase === 'exam' && paper && currentQuestion) {
    const isLowTime = remainingSeconds < 5 * 60;
    const currentResp = responses[currentQuestion.uid] ?? createEmptyResponse();

    const legendItems: Array<{ status: NtaQuestionStatus; label: string; count: number }> = [
      { status: 'attempted', label: 'Attempted', count: activeSubjectCounts.attempted },
      { status: 'not_attempted', label: 'Not Attempted', count: activeSubjectCounts.not_attempted },
      { status: 'marked', label: 'To be reviewed', count: activeSubjectCounts.marked },
      { status: 'not_viewed', label: 'Not viewed yet', count: activeSubjectCounts.not_viewed },
      {
        status: 'answered_marked',
        label: 'Answered & Marked for Review (will be considered for evaluation)',
        count: activeSubjectCounts.answered_marked,
      },
    ];

    const renderPaletteContent = (onPick?: () => void) => (
      <div className="space-y-4">
        {paletteSectionA.length > 0 && (
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
              <span>Section A (MCQs)</span>
              <span className="tabular-nums text-slate-400">{paletteSectionA.length}</span>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {paletteSectionA.map(({ q, idx }) => {
                const st = responses[q.uid]?.status ?? 'not_viewed';
                const isCur = idx === activeIndex;
                return (
                  <button
                    key={q.uid}
                    type="button"
                    onClick={() => {
                      navigateTo(activeSubject, idx);
                      onPick?.();
                    }}
                    className="flex items-center justify-center cursor-pointer focus:outline-none rounded-sm"
                    aria-label={`Question ${q.displayNumber}, status: ${st}`}
                    aria-current={isCur ? 'true' : undefined}
                  >
                    <NtaStatusShape
                      status={st}
                      label={q.displayNumber}
                      size="md"
                      isActive={isCur}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {paletteSectionB.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-dashed border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
              <span>Section B (Numericals)</span>
              <span className="tabular-nums text-slate-400">{paletteSectionB.length}</span>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {paletteSectionB.map(({ q, idx }) => {
                const st = responses[q.uid]?.status ?? 'not_viewed';
                const isCur = idx === activeIndex;
                return (
                  <button
                    key={q.uid}
                    type="button"
                    onClick={() => {
                      navigateTo(activeSubject, idx);
                      onPick?.();
                    }}
                    className="flex items-center justify-center cursor-pointer focus:outline-none rounded-sm"
                    aria-label={`Question ${q.displayNumber}, status: ${st}`}
                    aria-current={isCur ? 'true' : undefined}
                  >
                    <NtaStatusShape
                      status={st}
                      label={q.displayNumber}
                      size="md"
                      isActive={isCur}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );

    return (
      <div
        className="fixed inset-0 z-[100] bg-[#f8fafc] text-slate-900 flex flex-col overflow-hidden font-sans"
        style={{ colorScheme: 'light' }}
      >
        {/* TOP EXAM HEADER BAR */}
        <header className="shrink-0 bg-white border-b border-slate-300 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="w-full px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
            {/* Left: Live Countdown */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs sm:text-sm font-bold tabular-nums ${
                  isLowTime
                    ? 'bg-rose-50 border-rose-400 text-rose-700 animate-pulse'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <Clock className={`w-3.5 h-3.5 shrink-0 ${isLowTime ? 'text-rose-600' : 'text-slate-600'}`} aria-hidden="true" />
                <span className="hidden sm:inline font-semibold text-slate-600">Remaining Time:</span>
                <span>{formatNtaCountdown(remainingSeconds)}</span>
              </div>
              <span className="hidden xl:inline text-xs font-semibold text-slate-500 truncate max-w-[260px]">
                {paper.title}
              </span>
            </div>

            {/* Right: Subject Tabs + Status Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <div className="flex items-center gap-1" role="tablist" aria-label="Exam subjects">
                {paper.subjects.map((sid) => {
                  const active = sid === activeSubject;
                  const cfg = JEE_CBT_SUBJECTS[sid];
                  return (
                    <button
                      key={sid}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => navigateTo(sid, 0)}
                      className={`relative px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-t transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1d4ed8] text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                      }`}
                    >
                      <span>{cfg.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 right-0 bottom-0 h-[3px] bg-yellow-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-600">
                English
              </span>
              <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-bold text-blue-800">
                2026–27
              </span>

              {/* Mobile Palette Trigger */}
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(true)}
                className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Palette
              </button>
            </div>
          </div>
        </header>

        {/* MAIN CBT WORKSPACE */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
          <div className="h-full max-w-[1600px] mx-auto px-3 sm:px-4 py-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] gap-3">
            {/* LEFT: QUESTION PANEL (Dashed NTA Border) */}
            <section className="flex flex-col min-h-0 bg-white border border-dashed border-[#cbd5e1] rounded-md overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              {/* Question Panel Header Row */}
              <div className="shrink-0 px-4 sm:px-5 pt-3 pb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums">
                    Question No: {currentQuestion.displayNumber}
                  </h2>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                      currentQuestion.section === 'A'
                        ? 'bg-sky-50 border-sky-200 text-sky-800'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                    }`}
                  >
                    Section {currentQuestion.section} •{' '}
                    {currentQuestion.section === 'A' ? 'MCQ' : 'Numerical'}
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    aria-pressed={currentResp.bookmarked}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs font-semibold transition-colors cursor-pointer ${
                      currentResp.bookmarked
                        ? 'bg-amber-50 border-amber-400 text-amber-800'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${currentResp.bookmarked ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">
                      {currentResp.bookmarked ? 'Bookmarked' : 'Bookmark'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReportCopied(false);
                      setReportNotes('');
                      setReportModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 hover:underline cursor-pointer"
                  >
                    <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Report a question</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="w-7 h-7 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 inline-flex items-center justify-center cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Thin Blue Horizontal Divider (#38bdf8) */}
              <div className="h-[2px] w-full bg-[#38bdf8] shrink-0" />

              {/* Scrollable Question Body */}
              <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 space-y-5">
                {/* Metadata line (Strictly NO chapter/topic hints or solution spoilers) */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                  <span className="tabular-nums">
                    Year:{' '}
                    <span className="text-slate-700">
                      {formatJeeShiftBadge(
                        currentQuestion.year,
                        currentQuestion.session,
                        currentQuestion.shift,
                      )}
                    </span>
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    Marks: <span className="text-emerald-700">+4</span> /{' '}
                    <span className="text-rose-600">−1</span>
                  </span>
                </div>

                {/* Question Stem */}
                <div
                  className="text-[15.5px] sm:text-[16px] leading-[1.78] text-slate-900 break-words"
                  dangerouslySetInnerHTML={{ __html: currentStemHtml }}
                />

                {/* Centered WebP Diagram */}
                {currentQuestion.diagramUrl && (
                  <div className="bg-white p-3 rounded-lg border border-slate-200 max-w-md mx-auto relative group">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          src: currentQuestion.diagramUrl!,
                          alt: `Diagram for Question ${currentQuestion.displayNumber}`,
                        })
                      }
                      className="w-full block cursor-zoom-in focus:outline-none"
                      title="Click to zoom diagram"
                    >
                      <img
                        src={currentQuestion.diagramUrl}
                        alt={`Diagram for Question ${currentQuestion.displayNumber}`}
                        className="w-full h-auto max-h-72 object-contain mx-auto"
                      />
                      <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-slate-900/75 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                )}

                {/* Section A: Radio MCQ Options */}
                {currentQuestion.question_type === 'MCQ' && currentOptionEntries.length > 0 && (
                  <div
                    role="radiogroup"
                    aria-label="Answer options"
                    className="space-y-2.5 pt-1 max-w-3xl"
                  >
                    {currentOptionEntries.map(([key, rawVal]) => {
                      const optKey = key.toUpperCase();
                      const parsed = resolveCbtOptionValue(rawVal, currentQuestion.subjectBasePath);
                      const checked = draftAnswer.trim().toUpperCase() === optKey;
                      return (
                        <label
                          key={optKey}
                          className={`flex items-start gap-3 px-3.5 py-3 rounded-md border transition-colors cursor-pointer ${
                            checked
                              ? 'border-blue-600 bg-blue-50/75 ring-1 ring-blue-500/30'
                              : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-opt-${currentQuestion.uid}`}
                            value={optKey}
                            checked={checked}
                            onChange={() => setDraftAnswer(optKey)}
                            className="mt-1 h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500 shrink-0 cursor-pointer"
                          />
                          <span className="font-bold text-sm text-slate-700 shrink-0 mt-0.5">
                            ({optKey})
                          </span>
                          <div className="min-w-0 flex-1 space-y-2 text-slate-900">
                            {parsed.text && (
                              <div
                                className="text-[14.5px] sm:text-[15px] leading-relaxed break-words"
                                dangerouslySetInnerHTML={{
                                  __html: renderJeePhysicsMath(parsed.text),
                                }}
                              />
                            )}
                            {parsed.imageUrl && (
                              <div className="bg-white p-2 rounded border border-slate-200 max-w-xs">
                                <img
                                  src={parsed.imageUrl}
                                  alt={`Option ${optKey}`}
                                  className="w-full h-auto max-h-40 object-contain mx-auto"
                                />
                              </div>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}

                {/* Section B: Numerical Input + On-Screen Keypad */}
                {currentQuestion.question_type === 'NUMERICAL' && (
                  <div className="pt-1">
                    <NtaNumericKeypad value={draftAnswer} onChange={setDraftAnswer} />
                  </div>
                )}
              </div>

              {/* BOTTOM ACTION BAR (Exact NTA 5-State Machine) */}
              <div className="shrink-0 border-t border-dashed border-[#cbd5e1] bg-[#f8fafc] px-3 sm:px-5 py-3 space-y-2.5">
                {/* Row 1: 4 Colored NTA Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveAndNext}
                    className="px-3.5 sm:px-4 py-2 rounded bg-[#15803d] hover:bg-[#166534] text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    SAVE &amp; NEXT
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="px-3.5 sm:px-4 py-2 rounded bg-[#334155] hover:bg-[#1e293b] text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    CLEAR
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAndMarkForReview}
                    className="px-3.5 sm:px-4 py-2 rounded bg-[#d97706] hover:bg-[#b45309] text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    SAVE &amp; MARK FOR REVIEW
                  </button>
                  <button
                    type="button"
                    onClick={handleMarkForReviewAndNext}
                    className="px-3.5 sm:px-4 py-2 rounded bg-[#6d28d9] hover:bg-[#5b21b6] text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    MARK FOR REVIEW &amp; NEXT
                  </button>
                </div>

                {/* Row 2: PREVIOUS / NEXT on left, SUBMIT on right */}
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrevious}
                      disabled={isFirstGlobalQuestion}
                      className="px-3.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-wide text-slate-700 cursor-pointer"
                    >
                      « PREVIOUS
                    </button>
                    <button
                      type="button"
                      onClick={() => advanceNext(responses)}
                      disabled={isLastGlobalQuestion}
                      className="px-3.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-wide text-slate-700 cursor-pointer"
                    >
                      NEXT »
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(true)}
                    className="px-5 py-2 rounded bg-[#0f766e] hover:bg-[#115e59] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                  >
                    SUBMIT
                  </button>
                </div>
              </div>
            </section>

            {/* RIGHT SIDEBAR (Desktop): 2 Dashed-Border NTA Cards */}
            <aside className="hidden lg:flex flex-col gap-3 min-h-0 overflow-y-auto">
              {/* Card 1: Live NTA Status Legend */}
              <div className="bg-white border border-dashed border-[#cbd5e1] rounded-md p-4 space-y-3 shrink-0">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-dashed border-slate-200 pb-2">
                  {JEE_CBT_SUBJECTS[activeSubject].label} Status Summary
                </div>
                <div className="space-y-2.5">
                  {legendItems.map((item) => (
                    <div key={item.status} className="flex items-center gap-2.5">
                      <NtaStatusShape status={item.status} label={item.count} size="sm" />
                      <span className="text-[11.5px] font-medium text-slate-700 leading-tight">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 2: Question Palette Grid */}
              <div className="bg-white border border-dashed border-[#cbd5e1] rounded-md p-4 space-y-3 flex-1 min-h-0 overflow-y-auto">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-dashed border-slate-200 pb-2 flex items-center justify-between">
                  <span>Question Palette</span>
                  <span className="tabular-nums text-slate-400">
                    {currentSubjectQuestions.length} Qs
                  </span>
                </div>
                {renderPaletteContent()}
              </div>
            </aside>
          </div>
        </div>

        {/* MOBILE PALETTE DRAWER */}
        {mobilePaletteOpen && (
          <div
            className="lg:hidden fixed inset-0 z-[120] bg-slate-950/50 backdrop-blur-[1px] flex justify-end"
            onClick={() => setMobilePaletteOpen(false)}
          >
            <div
              className="w-80 max-w-[90vw] h-full bg-white shadow-2xl p-4 flex flex-col gap-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {JEE_CBT_SUBJECTS[activeSubject].label} Palette
                </h3>
                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(false)}
                  className="w-7 h-7 rounded border border-slate-200 inline-flex items-center justify-center text-slate-600 cursor-pointer"
                  aria-label="Close palette"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="space-y-2 border-b border-dashed border-slate-200 pb-3">
                {legendItems.map((item) => (
                  <div key={item.status} className="flex items-center gap-2.5">
                    <NtaStatusShape status={item.status} label={item.count} size="sm" />
                    <span className="text-xs text-slate-700 leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>
              {renderPaletteContent(() => setMobilePaletteOpen(false))}
            </div>
          </div>
        )}

        {/* SUBMIT CONFIRMATION MODAL */}
        {submitModalOpen && (
          <div
            className="fixed inset-0 z-[130] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSubmitModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Confirm test submission"
          >
            <div
              className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#0f766e] px-5 py-4 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    Exam Summary — Confirm Submission
                  </h3>
                  <p className="text-xs text-teal-100 tabular-nums mt-0.5">
                    Time Remaining: {formatNtaCountdown(remainingSeconds)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(false)}
                  aria-label="Close confirmation dialog"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 text-left">
                        <th className="border border-slate-200 px-3 py-2 font-bold">Subject</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold text-center text-emerald-700">Attempted</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold text-center text-orange-700">Not Attempted</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold text-center text-purple-700">Marked</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold text-center text-purple-800">Ans &amp; Marked*</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold text-center text-slate-600">Not Viewed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paper.subjects.map((sid) => {
                        const c = countStatuses(paper.questionsBySubject[sid] ?? [], responses);
                        return (
                          <tr key={sid}>
                            <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-900">
                              {JEE_CBT_SUBJECTS[sid].label}
                            </td>
                            <td className="border border-slate-200 px-3 py-2 text-center tabular-nums font-bold text-emerald-700">{c.attempted}</td>
                            <td className="border border-slate-200 px-3 py-2 text-center tabular-nums font-bold text-orange-700">{c.not_attempted}</td>
                            <td className="border border-slate-200 px-3 py-2 text-center tabular-nums font-bold text-purple-700">{c.marked}</td>
                            <td className="border border-slate-200 px-3 py-2 text-center tabular-nums font-bold text-purple-800">{c.answered_marked}</td>
                            <td className="border border-slate-200 px-3 py-2 text-center tabular-nums font-semibold text-slate-500">{c.not_viewed}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <p className="text-[11.5px] text-slate-500">
                  *Answered &amp; Marked for Review responses will be considered for final evaluation (+4 / −1). Once submitted, you cannot return to the exam screen.
                </p>

                <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(false)}
                    className="px-4 py-2 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
                  >
                    Return to Test
                  </button>
                  <button
                    type="button"
                    onClick={finalizeExam}
                    className="px-5 py-2 rounded bg-[#0f766e] hover:bg-[#115e59] text-white text-xs sm:text-sm font-extrabold shadow-xs cursor-pointer"
                  >
                    Yes, Submit Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* REPORT A QUESTION MODAL */}
        {reportModalOpen && (
          <div
            className="fixed inset-0 z-[130] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setReportModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Report a question"
          >
            <div
              className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Report Issue — {currentQuestion.id}
                </h3>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  aria-label="Close report dialog"
                  className="w-7 h-7 rounded hover:bg-slate-100 inline-flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Issue Category
                  </label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option>Wrong answer key or typo</option>
                    <option>Broken or blurry diagram</option>
                    <option>KaTeX / formula formatting issue</option>
                    <option>Out-of-syllabus question</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Optional Notes
                  </label>
                  <textarea
                    rows={3}
                    value={reportNotes}
                    onChange={(e) => setReportNotes(e.target.value)}
                    placeholder="Briefly describe the issue…"
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-600 resize-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={copyReportText}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    {reportCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Details
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:support@fluxlabphysics.com?subject=${encodeURIComponent(
                      `[JEE CBT Report] ${currentQuestion.id}`,
                    )}&body=${encodeURIComponent(reportText)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-bold"
                  >
                    Open Email Draft
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {zoomModal}
      </div>
    );
  }

  /* ========================================================================
     PHASE 1: PRE-TEST SETUP SCREEN
     ======================================================================== */
  const canStart =
    !generating &&
    (mode !== 'topic' || selectedChapterFiles.length > 0);

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-transparent text-slate-900 dark:text-slate-100 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/jee-physics"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to JEE Physics Hub</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 dark:bg-[#0b1222]/80 border border-slate-200/90 dark:border-white/[0.12] text-[11px] font-bold text-slate-700 dark:text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
            Authentic NTA Paper 1 Pattern · 2026–27
          </span>
        </div>

        {/* Resume In-Progress Session Banner */}
        {savedSession && (
          <div className="rounded-2xl border-2 border-amber-400/80 dark:border-amber-400/50 bg-amber-50/95 dark:bg-amber-950/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Unfinished Test Saved
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {savedSession.paper.title}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                Time left: <strong>{formatNtaCountdown(savedSession.remainingSeconds)}</strong> •{' '}
                {savedSession.paper.totalQuestions} Qs • Saved{' '}
                {new Date(savedSession.savedAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDiscardSession}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-white/[0.15] bg-white dark:bg-white/[0.06] hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Discard
              </button>
              <button
                type="button"
                onClick={handleResumeSession}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                Resume Test
              </button>
            </div>
          </div>
        )}

        {/* Setup Hero Header */}
        <header className="rounded-[26px] border border-slate-200/90 dark:border-white/[0.12] bg-white/92 dark:bg-[#0b1222]/85 backdrop-blur-xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-400/30 text-[11px] font-bold text-blue-800 dark:text-blue-200">
                NTA Computer-Based Test Simulator
              </div>
              <h1
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                JEE Main CBT Mock &amp; Quiz Engine
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Real NTA exam interface powered by the live FluxLab Physics, Chemistry &amp; Mathematics Grand Master PYQ archives (2017–2026) — zero spoilers during the test, instant scorecard &amp; derivation review after submit.
              </p>
            </div>

            {/* Marking Scheme Card */}
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/[0.1] bg-slate-50/95 dark:bg-white/[0.04] p-4 shrink-0 sm:min-w-[260px] space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                NTA Paper 1 Marking Rules
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/25 px-2 py-2">
                  <div className="text-lg font-black text-emerald-700 dark:text-emerald-300 tabular-nums">+4</div>
                  <div className="text-[10.5px] font-bold text-emerald-800 dark:text-emerald-200">Correct</div>
                </div>
                <div className="rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 px-2 py-2">
                  <div className="text-lg font-black text-rose-700 dark:text-rose-300 tabular-nums">−1</div>
                  <div className="text-[10.5px] font-bold text-rose-800 dark:text-rose-200">Wrong*</div>
                </div>
                <div className="rounded-lg bg-slate-100 dark:bg-white/[0.08] border border-slate-200 dark:border-white/[0.1] px-2 py-2">
                  <div className="text-lg font-black text-slate-700 dark:text-slate-200 tabular-nums">0</div>
                  <div className="text-[10.5px] font-bold text-slate-600 dark:text-slate-300">Skipped</div>
                </div>
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">
                *Negative marking applies to both Section A (MCQs) and compulsory Section B (Numericals).
              </p>
            </div>
          </div>

          {/* 3 Test Mode Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            {(
              [
                {
                  id: 'full' as JeeCbtMode,
                  title: 'Whole Syllabus (Full PCM)',
                  badge: '75 Qs • 300 Marks • 180 min',
                  desc: '25 Physics + 25 Chemistry + 25 Math (each: 20 MCQs + 5 compulsory Numericals).',
                },
                {
                  id: 'subject' as JeeCbtMode,
                  title: 'Subject-Wise Mock',
                  badge: '25 Qs • 100 Marks • 60 min',
                  desc: 'Focused full-length mock for Physics, Chemistry, or Mathematics.',
                },
                {
                  id: 'topic' as JeeCbtMode,
                  title: 'Chapter / Topic-Wise Quiz',
                  badge: '10–25 Qs • 2.4 min/Q',
                  desc: 'Pick 1 or more chapters with auto-balanced 80% MCQ + 20% Numerical split.',
                },
              ] as const
            ).map((card) => {
              const active = mode === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setMode(card.id)}
                  aria-pressed={active}
                  className={`text-left rounded-2xl border-2 p-4 transition-all cursor-pointer space-y-2 ${
                    active
                      ? 'border-[#1d4ed8] dark:border-cyan-400 bg-blue-50/75 dark:bg-cyan-500/12 shadow-sm'
                      : 'border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] hover:border-slate-300 dark:hover:border-white/[0.2]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {card.title}
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active
                          ? 'border-[#1d4ed8] bg-[#1d4ed8] dark:border-cyan-400 dark:bg-cyan-400 text-white dark:text-slate-950'
                          : 'border-slate-300 dark:border-white/[0.25]'
                      }`}
                    >
                      {active && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                    </span>
                  </div>
                  <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.08] text-[11px] font-bold tabular-nums text-slate-700 dark:text-slate-200">
                    {card.badge}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </header>

        {/* Configuration Panel */}
        <section className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.12] bg-white/92 dark:bg-[#0b1222]/85 backdrop-blur-xl p-5 sm:p-7 shadow-sm space-y-6">
          {/* Subject Picker for Subject / Topic modes */}
          {(mode === 'subject' || mode === 'topic') && (
            <div className="space-y-2.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Select Subject
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {JEE_CBT_SUBJECT_ORDER.map((sid) => {
                  const cfg = JEE_CBT_SUBJECTS[sid];
                  const m = manifests[sid];
                  const err = manifestErrors[sid];
                  const active = setupSubject === sid;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => setSetupSubject(sid)}
                      aria-pressed={active}
                      className={`rounded-xl border-2 px-4 py-3 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#1d4ed8] dark:border-cyan-400 bg-blue-50/75 dark:bg-cyan-500/12'
                          : 'border-slate-200 dark:border-white/[0.1] bg-slate-50/70 dark:bg-white/[0.03] hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {cfg.label}
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                          {err
                            ? 'Archive unreachable'
                            : m
                              ? `${m.total_chapters} chapters • ${m.total_questions.toLocaleString('en-IN')} Qs`
                              : manifestLoading
                                ? 'Loading index…'
                                : 'Ready'}
                        </div>
                      </div>
                      {active && (
                        <CheckCircle2 className="w-5 h-5 text-[#1d4ed8] dark:text-cyan-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Full PCM Subject Readiness Strip */}
          {mode === 'full' && (
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Live Subject Archives Connected
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {JEE_CBT_SUBJECT_ORDER.map((sid) => {
                  const cfg = JEE_CBT_SUBJECTS[sid];
                  const m = manifests[sid];
                  const err = manifestErrors[sid];
                  return (
                    <div
                      key={sid}
                      className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-2 ${
                        err
                          ? 'border-amber-300 bg-amber-50/80 dark:bg-amber-950/30 dark:border-amber-500/40'
                          : 'border-slate-200 dark:border-white/[0.1] bg-slate-50/70 dark:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {cfg.label}
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                          {err
                            ? 'Temporarily unreachable'
                            : m
                              ? `20 MCQ + 5 Num from ${m.total_questions.toLocaleString('en-IN')} Qs`
                              : 'Connecting…'}
                        </div>
                      </div>
                      {err ? (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                      ) : m ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-slate-400 animate-spin shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Topic Mode: Chapter Multi-Select + Question Count Selector */}
          {mode === 'topic' && (
            <div className="space-y-5 pt-2 border-t border-slate-200/80 dark:border-white/[0.08]">
              {/* Question Count Selector */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Question Count &amp; Duration (Exact 2.4 min/Q NTA Pace)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TOPIC_COUNT_OPTIONS.map((opt) => {
                    const active = topicCount === opt.count;
                    const numQ = Math.round(opt.count * 0.2);
                    const mcqQ = opt.count - numQ;
                    return (
                      <button
                        key={opt.count}
                        type="button"
                        onClick={() => setTopicCount(opt.count)}
                        aria-pressed={active}
                        className={`rounded-xl border-2 px-3 py-2.5 text-center transition-all cursor-pointer ${
                          active
                            ? 'border-[#1d4ed8] dark:border-cyan-400 bg-blue-50/75 dark:bg-cyan-500/12'
                            : 'border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] hover:border-slate-300'
                        }`}
                      >
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                          {opt.count} Qs ({opt.minutes} min)
                        </div>
                        <div className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                          {mcqQ} MCQ + {numQ} Num
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Select Chapters */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Select {JEE_CBT_SUBJECTS[setupSubject].label} Chapters ({selectedChapterFiles.length} selected)
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      <input
                        type="text"
                        value={chapterSearch}
                        onChange={(e) => setChapterSearch(e.target.value)}
                        placeholder="Filter chapters…"
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedChapterFiles(
                          (activeSetupManifest?.chapters ?? []).map((c) => c.file),
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-white/[0.05] hover:bg-slate-100 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedChapterFiles([])}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-white/[0.05] hover:bg-slate-100 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {manifestErrors[setupSubject] ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/35 p-4 text-xs text-rose-800 dark:text-rose-200">
                    Could not load {JEE_CBT_SUBJECTS[setupSubject].label} chapters:{' '}
                    {manifestErrors[setupSubject]}
                  </div>
                ) : !activeSetupManifest ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="h-11 rounded-lg bg-slate-100 dark:bg-white/[0.05] animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
                    {filteredSetupChapters.map((ch) => {
                      const checked = selectedChapterFiles.includes(ch.file);
                      const displayCount = activeSyllabusOnly ? ch.in_syllabus : ch.count;
                      return (
                        <label
                          key={ch.file}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#1d4ed8] dark:border-cyan-400 bg-blue-50/75 dark:bg-cyan-500/12 text-slate-900 dark:text-white'
                              : 'border-slate-200 dark:border-white/[0.1] bg-slate-50/60 dark:bg-white/[0.03] hover:bg-slate-100/80 dark:hover:bg-white/[0.07] text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChapterSelection(ch.file)}
                              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 shrink-0 cursor-pointer"
                            />
                            <span className="font-semibold truncate">{ch.chapter}</span>
                          </div>
                          <span className="text-[10.5px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-white dark:bg-white/[0.08] border border-slate-200 dark:border-white/[0.1] text-slate-600 dark:text-slate-300 shrink-0">
                            {displayCount}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pre-Test Filters Row */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              {/* Active Syllabus Only Toggle */}
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <button
                  type="button"
                  role="switch"
                  aria-checked={activeSyllabusOnly}
                  onClick={() => setActiveSyllabusOnly((prev) => !prev)}
                  className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                    activeSyllabusOnly
                      ? 'bg-emerald-600'
                      : 'bg-slate-300 dark:bg-white/[0.2]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      activeSyllabusOnly ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                  Active Syllabus Only
                </span>
              </label>

              {/* Year Range Filter */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="cbt-year-filter"
                  className="text-xs font-bold text-slate-500 dark:text-slate-400"
                >
                  Year Range:
                </label>
                <select
                  id="cbt-year-filter"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 dark:border-white/[0.15] bg-white dark:bg-[#111827] px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All (2017–2026)</option>
                  <option value="recent">Recent (2024–2026)</option>
                  {SPECIFIC_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr} Only
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Start Button */}
            <button
              type="button"
              onClick={handleStartTest}
              disabled={!canStart}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0f766e] hover:bg-[#115e59] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Building Paper ({genProgress.pct}%)…</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>
                    {mode === 'full'
                      ? 'Start Full PCM Mock (180 min)'
                      : mode === 'subject'
                        ? `Start ${JEE_CBT_SUBJECTS[setupSubject].label} Mock (60 min)`
                        : `Start Topic Quiz (${Math.round(topicCount * 2.4)} min)`}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Generation Progress Bar */}
          {generating && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>{genProgress.label}</span>
                <span className="tabular-nums">{genProgress.pct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1d4ed8] to-[#0f766e] transition-all duration-200"
                  style={{ width: `${genProgress.pct}%` }}
                />
              </div>
            </div>
          )}

          {/* Error Notice */}
          {genError && (
            <div className="rounded-xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/35 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{genError}</span>
            </div>
          )}
        </section>

        {/* Recent Attempts History */}
        {history.length > 0 && (
          <section className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.1] bg-white/90 dark:bg-[#0b1222]/80 backdrop-blur-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white inline-flex items-center gap-2">
                <History className="w-4 h-4 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                Recent Attempts
              </h2>
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('fluxlab_jee_cbt_history_v1');
                  setHistory([]);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Clear History
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100/90 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 text-left">
                    <th className="px-3 py-2 font-bold rounded-tl-lg">Test</th>
                    <th className="px-3 py-2 font-bold text-center">Score</th>
                    <th className="px-3 py-2 font-bold text-center">Accuracy</th>
                    <th className="px-3 py-2 font-bold text-center">C / W / S</th>
                    <th className="px-3 py-2 font-bold text-center">Time</th>
                    <th className="px-3 py-2 font-bold text-right rounded-tr-lg">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/[0.07]">
                  {history.slice(0, 8).map((item) => (
                    <tr key={item.id}>
                      <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </td>
                      <td className="px-3 py-2.5 text-center font-extrabold tabular-nums text-blue-700 dark:text-cyan-300">
                        {item.score}/{item.totalMarks}
                      </td>
                      <td className="px-3 py-2.5 text-center tabular-nums font-semibold">
                        {item.accuracyPct}%
                      </td>
                      <td className="px-3 py-2.5 text-center tabular-nums text-xs">
                        <span className="text-emerald-700 dark:text-emerald-400 font-bold">{item.correct}</span>
                        {' / '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">{item.incorrect}</span>
                        {' / '}
                        <span className="text-slate-500">{item.unattempted}</span>
                      </td>
                      <td className="px-3 py-2.5 text-center tabular-nums text-slate-600 dark:text-slate-300">
                        {formatDurationCompact(item.timeTakenSeconds)}
                      </td>
                      <td className="px-3 py-2.5 text-right text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {new Date(item.completedAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
