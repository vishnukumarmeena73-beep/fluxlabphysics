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
        <div className="rounded-xl border border-indigo-500/30 bg-slate-950/90 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-indigo-950/30 px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-indigo-300">
                Virtual Sample Files
              </span>
              {mountedFileNames.length > 0 && (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-950/40 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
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
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                    activeFileIdx === idx
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {f.filename}
                </button>
              ))}
            </div>
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs text-indigo-100 leading-relaxed whitespace-pre-wrap">
            {sampleFiles[activeFileIdx]?.content}
          </pre>
        </div>
      )}

      {/* Main Python Code Snippet */}
      {codeSnippet && (
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/95 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-cyan-300">{modeLabel}</span>
              {mountedFileNames.length > 0 && (
                <span className="rounded-full border border-indigo-500/30 bg-indigo-950/40 px-2 py-0.5 font-mono text-[10px] text-indigo-300">
                  {mountedFileNames.length} virtual file{mountedFileNames.length === 1 ? '' : 's'} mounted
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setEditMode((m) => !m)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  editMode
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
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
                  className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-xs font-medium text-amber-300 hover:bg-amber-500/25 transition-colors"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700 transition-colors"
              >
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
              {expectedStdout !== undefined && (
                <button
                  type="button"
                  onClick={() => setShowOutput((o) => !o)}
                  className="rounded-md bg-slate-800 border border-emerald-500/30 px-2.5 py-1 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  {showOutput ? 'Hide Verified' : 'Verified Output'}
                </button>
              )}
              <button
                type="button"
                disabled={runStatus !== 'idle' || !code.trim()}
                onClick={handleRunLivePython}
                className="rounded-md bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 px-3 py-1 text-xs font-semibold text-slate-950 transition-colors cursor-pointer"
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
              className="w-full resize-y bg-slate-950 p-4 font-mono text-xs sm:text-sm text-slate-100 leading-relaxed focus:outline-none focus:ring-1 focus:ring-inset focus:ring-cyan-500/60"
            />
          ) : (
            <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm text-slate-100 leading-relaxed">
              {code.split('\n').map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span className="w-6 shrink-0 select-none text-right text-slate-600">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              ))}
            </pre>
          )}

          {/* Live Python 3 Console */}
          {(runStatus !== 'idle' || runResult !== null) && (
            <div className="border-t border-slate-800 bg-slate-900/90 px-4 py-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-cyan-300">
                    Live Python 3 Console
                  </span>
                  {runResult !== null && (
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300 tabular-nums">
                      {runResult.durationMs} ms
                    </span>
                  )}
                  {matchesVerified && (
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Matches Verified Output ✓
                    </span>
                  )}
                </div>
                {runResult !== null && (
                  <button
                    type="button"
                    onClick={() => setRunResult(null)}
                    className="text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>

              {runStatus !== 'idle' ? (
                <p className="font-mono text-xs text-slate-400">
                  {runStatus === 'loading'
                    ? 'Downloading Pyodide Python 3 runtime (first run only, cached afterward)...'
                    : 'Executing Python 3 in isolated browser sandbox...'}
                </p>
              ) : runResult !== null ? (
                <div className="space-y-2">
                  <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs sm:text-sm text-emerald-200 whitespace-pre-wrap">
                    {runResult.stdout || (runResult.stderr || runResult.error ? '(no stdout)' : '(no output)')}
                  </pre>
                  {runResult.stderr && (
                    <pre className="overflow-x-auto rounded-lg border border-rose-500/35 bg-rose-950/35 p-3 font-mono text-xs text-rose-200 whitespace-pre-wrap">
                      {runResult.stderr}
                    </pre>
                  )}
                  {runResult.error && (
                    <pre className="overflow-x-auto rounded-lg border border-rose-500/40 bg-rose-950/45 p-3 font-mono text-xs text-rose-300 whitespace-pre-wrap">
                      {runResult.error}
                    </pre>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {showOutput && expectedStdout !== undefined && (
            <div className="border-t border-slate-800 bg-emerald-950/30 px-4 py-3">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-emerald-400 mb-1">
                Verified Python 3 Output (stdout)
              </div>
              <pre className="font-mono text-xs sm:text-sm text-emerald-200 whitespace-pre-wrap">
                {expectedStdout || '(no output)'}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Interactive Dry-Run Trace Stepper */}
      {trace.length > 0 && currentStep && (
        <div className="rounded-xl border border-cyan-500/30 bg-slate-900/80 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-cyan-950/30 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-cyan-300">
                Dry-Run Trace Stepper
              </span>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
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
                className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= trace.length - 1) setStepIdx(0);
                  setAutoPlaying((p) => !p);
                }}
                className="rounded-md bg-cyan-500/20 px-2.5 py-1 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/30"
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
                className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            <div className="rounded-lg bg-slate-950/90 border border-slate-800 px-3 py-2 font-mono text-xs text-amber-300">
              <span className="text-slate-500 mr-2">Executing:</span>
              {currentStep.line}
            </div>

            {Object.keys(currentStep.state ?? {}).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {Object.entries(currentStep.state).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 font-mono text-xs"
                  >
                    <span className="text-slate-400">{k}</span>
                    <span className="text-slate-600 mx-1.5">=</span>
                    <span className="text-cyan-300 font-semibold">{v}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-slate-300 leading-relaxed">{currentStep.note}</p>

            {currentStep.output !== undefined && (
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-1.5 font-mono text-xs text-emerald-300">
                <span className="text-slate-400 mr-2">Output:</span>
                {currentStep.output}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
