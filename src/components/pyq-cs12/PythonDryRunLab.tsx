import React, { useState, useEffect } from 'react';
import type { DryRunStep, VirtualFile } from '../../types/pyq-cs12';
import {
  isPyodideReady,
  runPythonInBrowser,
  type PythonRunResult,
} from './pyodideRunner';

interface PythonDryRunLabProps {
  codeSnippet?: string;
  expectedStdout?: string;
  dryRunTrace?: DryRunStep[];
  sampleFiles?: VirtualFile[];
  modeLabel?: string;
}

export const PythonDryRunLab: React.FC<PythonDryRunLabProps> = ({
  codeSnippet,
  expectedStdout,
  dryRunTrace,
  sampleFiles,
  modeLabel = 'Python 3.12 Verified Lab',
}) => {
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);

  // Live editable Python 3 (Pyodide) state
  const [code, setCode] = useState(codeSnippet ?? '');
  const [editMode, setEditMode] = useState(false);
  const [runStatus, setRunStatus] = useState<'idle' | 'loading' | 'running'>('idle');
  const [runResult, setRunResult] = useState<PythonRunResult | null>(null);

  const trace = dryRunTrace ?? [];
  const currentStep = trace[stepIdx];
  const mountedFileNames = (sampleFiles ?? [])
    .filter((f) => f.fileType !== 'binary_spec')
    .map((f) => f.filename);
  const isModified = code !== (codeSnippet ?? '');
  const matchesVerified =
    runResult !== null &&
    runResult.error === null &&
    expectedStdout !== undefined &&
    runResult.stdout.trim() === expectedStdout.trim();

  useEffect(() => {
    setStepIdx(0);
    setAutoPlaying(false);
    setShowOutput(false);
    setActiveFileIdx(0);
    setCode(codeSnippet ?? '');
    setEditMode(false);
    setRunStatus('idle');
    setRunResult(null);
  }, [codeSnippet]);

  useEffect(() => {
    if (!autoPlaying || trace.length === 0) return;
    if (stepIdx >= trace.length - 1) {
      setAutoPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => s + 1), 1300);
    return () => window.clearTimeout(timer);
  }, [autoPlaying, stepIdx, trace.length]);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable in non-HTTPS context
    }
  };

  const handleRunLivePython = async () => {
    if (!code.trim() || runStatus !== 'idle') return;
    setRunStatus(isPyodideReady() ? 'running' : 'loading');
    setRunResult(null);
    try {
      const result = await runPythonInBrowser(code, sampleFiles);
      setRunResult(result);
    } catch (err) {
      setRunResult({
        stdout: '',
        stderr: '',
        error: err instanceof Error ? err.message : String(err),
        durationMs: 0,
      });
    } finally {
      setRunStatus('idle');
    }
  };

  return (
    <div className="space-y-3">
      {/* Virtual Sample Files Viewer for File Handling questions */}
      {sampleFiles && sampleFiles.length > 0 && (
        <div className="rounded-xl border border-indigo-300 dark:border-indigo-500/30 bg-[var(--study-bg)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--study-border)] bg-indigo-50 dark:bg-indigo-950/35 px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-indigo-800 dark:text-indigo-300">
                Virtual Sample Files
              </span>
              {mountedFileNames.length > 0 && (
                <span className="rounded-full border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/40 px-2 py-0.5 font-mono text-[10px] font-medium dark:text-emerald-300">
                  Mounted in Python runtime
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sampleFiles.map((f, idx) => (
                <button
                  key={f.filename}
                  type="button"
                  onClick={() => setActiveFileIdx(idx)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    activeFileIdx === idx
                      ? 'bg-indigo-600 text-white font-semibold dark:bg-indigo-500'
                      : 'bg-[var(--study-surface)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-indigo-500/50'
                  }`}
                >
                  {f.filename}
                </button>
              ))}
            </div>
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs text-[var(--study-ink)] leading-relaxed whitespace-pre-wrap">
            {sampleFiles[activeFileIdx]?.content}
          </pre>
        </div>
      )}

      {/* Main Python Code Snippet */}
      {codeSnippet && (
        <div className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--study-border)] bg-[var(--study-panel)] px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">
                {modeLabel}
              </span>
              {mountedFileNames.length > 0 && (
                <span className="rounded-full border border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-950/40 px-2 py-0.5 font-mono text-[10px] dark:text-indigo-300">
                  {mountedFileNames.length} virtual file{mountedFileNames.length === 1 ? '' : 's'} mounted
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setEditMode((m) => !m)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  editMode
                    ? 'bg-cyan-50 text-cyan-800 border border-cyan-400 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/30'
                    : 'bg-[var(--study-surface)] text-[var(--study-ink)] border border-[var(--study-border)] hover:border-cyan-500/50'
                }`}
              >
                {editMode ? 'View (Line Numbers)' : 'Edit Code'}
              </button>
              {isModified && (
                <button
                  type="button"
                  onClick={() => {
                    setCode(codeSnippet ?? '');
                    setRunResult(null);
                  }}
                  className="rounded-md bg-amber-50 border border-amber-300 text-amber-900 hover:bg-amber-100 dark:bg-amber-500/15 dark:border-amber-500/30 px-2.5 py-1 text-xs font-medium dark:text-amber-300 dark:hover:bg-amber-500/25 transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-[var(--study-surface)] border border-[var(--study-border)] px-2.5 py-1 text-xs text-[var(--study-ink)] hover:border-cyan-500/50 transition-colors cursor-pointer"
              >
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
              {expectedStdout !== undefined && (
                <button
                  type="button"
                  onClick={() => setShowOutput((o) => !o)}
                  className="rounded-md bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 dark:bg-slate-800 dark:border-emerald-500/30 px-2.5 py-1 text-xs font-medium dark:text-emerald-300 dark:hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  {showOutput ? 'Hide Verified' : 'Verified Output'}
                </button>
              )}
              <button
                type="button"
                disabled={runStatus !== 'idle' || !code.trim()}
                onClick={handleRunLivePython}
                className="rounded-md bg-cyan-700 hover:bg-cyan-800 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 disabled:opacity-60 px-3 py-1 text-xs font-semibold dark:text-slate-950 transition-colors cursor-pointer"
              >
                {runStatus === 'loading'
                  ? 'Loading Python 3...'
                  : runStatus === 'running'
                  ? 'Running...'
                  : '▶ Run Live Python'}
              </button>
            </div>
          </div>

          {editMode ? (
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              aria-label="Editable Python 3 code"
              rows={Math.max(6, Math.min(24, code.split('\n').length + 2))}
              className="w-full resize-y bg-[var(--study-bg)] p-4 font-mono text-xs sm:text-sm text-[var(--study-ink)] leading-relaxed focus:outline-none focus:ring-1 focus:ring-inset focus:ring-cyan-500/60"
            />
          ) : (
            <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm text-[var(--study-ink)] leading-relaxed">
              {code.split('\n').map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span className="w-6 shrink-0 select-none text-right text-[var(--study-ink-muted)] opacity-70">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              ))}
            </pre>
          )}

          {/* Live Python 3 Console */}
          {(runStatus !== 'idle' || runResult !== null) && (
            <div className="border-t border-[var(--study-border)] bg-[var(--study-panel)] px-4 py-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-cyan-800 dark:text-cyan-300">
                    Live Python 3 Console
                  </span>
                  {runResult !== null && (
                    <span className="rounded-full bg-[var(--study-surface)] border border-[var(--study-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--study-ink-muted)] tabular-nums">
                      {runResult.durationMs} ms
                    </span>
                  )}
                  {matchesVerified && (
                    <span className="rounded-full border border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold dark:text-emerald-300">
                      Matches Verified Output ✓
                    </span>
                  )}
                </div>
                {runResult !== null && (
                  <button
                    type="button"
                    onClick={() => setRunResult(null)}
                    className="text-[11px] text-[var(--study-ink-muted)] hover:text-[var(--study-ink)] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {runStatus !== 'idle' ? (
                <p className="font-mono text-xs text-[var(--study-ink-muted)]">
                  {runStatus === 'loading'
                    ? 'Downloading Pyodide Python 3 runtime (first run only, cached afterward)...'
                    : 'Executing Python 3 in isolated browser sandbox...'}
                </p>
              ) : runResult !== null ? (
                <div className="space-y-2">
                  <pre className="overflow-x-auto rounded-lg border border-[var(--study-border)] bg-[var(--study-bg)] p-3 font-mono text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 whitespace-pre-wrap">
                    {runResult.stdout || (runResult.stderr || runResult.error ? '(no stdout)' : '(no output)')}
                  </pre>
                  {runResult.stderr && (
                    <pre className="overflow-x-auto rounded-lg border border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/35 dark:bg-rose-950/35 p-3 font-mono text-xs dark:text-rose-200 whitespace-pre-wrap">
                      {runResult.stderr}
                    </pre>
                  )}
                  {runResult.error && (
                    <pre className="overflow-x-auto rounded-lg border border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/45 p-3 font-mono text-xs dark:text-rose-300 whitespace-pre-wrap">
                      {runResult.error}
                    </pre>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {showOutput && expectedStdout !== undefined && (
            <div className="border-t border-[var(--study-border)] bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-3">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-800 dark:text-emerald-400 mb-1">
                Verified Python 3 Output (stdout)
              </div>
              <pre className="font-mono text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 whitespace-pre-wrap">
                {expectedStdout || '(no output)'}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Interactive Dry-Run Trace Stepper */}
      {trace.length > 0 && currentStep && (
        <div className="rounded-xl border border-cyan-300 dark:border-cyan-500/30 bg-[var(--study-surface)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--study-border)] bg-cyan-50/70 dark:bg-cyan-950/30 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-cyan-800 dark:text-cyan-300">
                Dry-Run Trace Stepper
              </span>
              <span className="rounded-full bg-[var(--study-surface)] border border-[var(--study-border)] px-2 py-0.5 font-mono text-[11px] text-[var(--study-ink-muted)]">
                Step {stepIdx + 1} / {trace.length}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  setAutoPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
                className="rounded-md bg-[var(--study-surface)] border border-[var(--study-border)] px-2.5 py-1 text-xs text-[var(--study-ink)] hover:bg-[var(--study-panel)] disabled:opacity-40 cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= trace.length - 1) setStepIdx(0);
                  setAutoPlaying((p) => !p);
                }}
                className="rounded-md border border-cyan-300 bg-cyan-100 text-cyan-900 hover:bg-cyan-200/70 dark:border-cyan-500/30 dark:bg-cyan-500/20 px-2.5 py-1 text-xs font-semibold dark:text-cyan-300 dark:hover:bg-cyan-500/30 cursor-pointer"
              >
                {autoPlaying ? '⏸ Pause' : '▶ Auto'}
              </button>
              <button
                type="button"
                disabled={stepIdx >= trace.length - 1}
                onClick={() => {
                  setAutoPlaying(false);
                  setStepIdx((s) => Math.min(trace.length - 1, s + 1));
                }}
                className="rounded-md bg-[var(--study-surface)] border border-[var(--study-border)] px-2.5 py-1 text-xs text-[var(--study-ink)] hover:bg-[var(--study-panel)] disabled:opacity-40 cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <div className="rounded-lg bg-[var(--study-bg)] border border-[var(--study-border)] px-3 py-2 font-mono text-xs text-amber-800 dark:text-amber-300">
              <span className="text-[var(--study-ink-muted)] mr-2">Executing:</span>
              {currentStep.line}
            </div>

            {Object.keys(currentStep.state ?? {}).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {Object.entries(currentStep.state).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-lg border border-[var(--study-border)] bg-[var(--study-bg)] px-2.5 py-1.5 font-mono text-xs"
                  >
                    <span className="text-[var(--study-ink-muted)]">{k}</span>
                    <span className="text-[var(--study-ink-muted)] opacity-60 mx-1.5">=</span>
                    <span className="text-cyan-800 dark:text-cyan-300 font-semibold">{v}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-[var(--study-ink)] leading-relaxed">{currentStep.note}</p>

            {currentStep.output !== undefined && (
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/35 px-3 py-1.5 font-mono text-xs dark:text-emerald-300">
                <span className="text-[var(--study-ink-muted)] mr-2">Output:</span>
                {currentStep.output}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
