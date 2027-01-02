import React, { useState, useEffect } from 'react';
import type { SqlPayload, SqlResultTable } from '../../types/pyq-cs12';

interface LiveSqlLabProps {
  sqlPayload: SqlPayload;
}

declare global {
  interface Window {
    initSqlJs?: (config: { locateFile: (file: string) => string }) => Promise<{
      Database: new () => {
        run: (sql: string) => void;
        exec: (sql: string) => Array<{ columns: string[]; values: Array<Array<string | number | null>> }>;
        close: () => void;
      };
    }>;
  }
}

let sqlJsLoaderPromise: Promise<NonNullable<Window['initSqlJs']>> | null = null;

function loadSqlJs(): Promise<NonNullable<Window['initSqlJs']>> {
  if (window.initSqlJs) return Promise.resolve(window.initSqlJs);
  if (sqlJsLoaderPromise) return sqlJsLoaderPromise;
  sqlJsLoaderPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/sql.js@1.11.0/dist/sql-wasm.js';
    script.async = true;
    script.onload = () => {
      if (window.initSqlJs) resolve(window.initSqlJs);
      else reject(new Error('sql.js loaded without window.initSqlJs'));
    };
    script.onerror = () => reject(new Error('Failed to load sql.js from CDN'));
    document.head.appendChild(script);
  });
  return sqlJsLoaderPromise;
}

export const LiveSqlLab: React.FC<LiveSqlLabProps> = ({ sqlPayload }) => {
  const [query, setQuery] = useState(sqlPayload.expectedQuery[0] ?? 'SELECT * FROM ...;');
  const [running, setRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [liveTables, setLiveTables] = useState<SqlResultTable[]>([]);
  const [showExpected, setShowExpected] = useState(false);

  useEffect(() => {
    setQuery(sqlPayload.expectedQuery[0] ?? '');
    setLiveTables([]);
    setErrorMsg(null);
    setShowExpected(false);
  }, [sqlPayload]);

  const handleRunSql = async () => {
    setRunning(true);
    setErrorMsg(null);
    setLiveTables([]);
    try {
      const initSqlJs = await loadSqlJs();
      const SQL = await initSqlJs({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/sql.js@1.11.0/dist/${file}`,
      });
      const db = new SQL.Database();
      try {
        if (sqlPayload.sqlSchema) db.run(sqlPayload.sqlSchema);
        if (sqlPayload.sampleRows) db.run(sqlPayload.sampleRows);
        const results = db.exec(query);
        if (results.length === 0) {
          setLiveTables([
            {
              partLabel: 'Query executed successfully (0 rows returned / DML applied)',
              columns: ['Status'],
              rows: [['OK']],
            },
          ]);
        } else {
          setLiveTables(
            results.map((r, i) => ({
              partLabel: `Result Set ${i + 1}`,
              columns: r.columns,
              rows: r.values,
            }))
          );
        }
      } finally {
        db.close();
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Schema & Sample Rows Collapsible */}
      <details className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] overflow-hidden">
        <summary className="cursor-pointer px-3.5 py-2.5 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 bg-[var(--study-panel)] hover:bg-[var(--study-surface)] transition-colors">
          Schema &amp; Sample Data ({sqlPayload.databaseName ?? 'SQLite / MySQL Sandbox'})
        </summary>
        <div className="border-t border-[var(--study-border)] p-3 space-y-2 font-mono text-[11px] text-[var(--study-ink)] overflow-x-auto">
          <pre className="whitespace-pre-wrap text-cyan-800 dark:text-cyan-200">{sqlPayload.sqlSchema}</pre>
          <pre className="whitespace-pre-wrap text-[var(--study-ink-muted)]">{sqlPayload.sampleRows}</pre>
        </div>
      </details>

      {/* Interactive SQL Editor */}
      <div className="rounded-xl border border-sky-300 dark:border-sky-500/30 bg-[var(--study-bg)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--study-border)] bg-sky-50 dark:bg-sky-950/30 px-3.5 py-2">
          <span className="font-mono text-xs font-semibold text-sky-800 dark:text-sky-300">
            Live Browser SQL Runner (sql.js)
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {sqlPayload.expectedQuery.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuery(q)}
                className="rounded-md bg-[var(--study-surface)] border border-[var(--study-border)] px-2 py-1 font-mono text-[11px] text-[var(--study-ink)] hover:border-sky-500/50 cursor-pointer"
                title={q}
              >
                Load Q{idx + 1}
              </button>
            ))}
            <button
              type="button"
              disabled={running}
              onClick={handleRunSql}
              className="rounded-md bg-sky-700 hover:bg-sky-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 px-3 py-1 text-xs font-semibold dark:text-slate-950 disabled:opacity-50 cursor-pointer"
            >
              {running ? 'Running...' : '▶ Run SQL'}
            </button>
          </div>
        </div>

        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
          spellCheck={false}
          className="w-full resize-y bg-[var(--study-bg)] p-3.5 font-mono text-xs sm:text-sm text-[var(--study-ink)] focus:outline-none focus:ring-1 focus:ring-inset focus:ring-sky-500/50"
          placeholder="Write your SQL query here..."
        />

        {sqlPayload.dialectNote && (
          <div className="border-t border-[var(--study-border)] px-3.5 py-1.5 text-[11px] text-amber-900 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/25">
            Note: {sqlPayload.dialectNote}
          </div>
        )}
      </div>

      {/* Live Execution Error */}
      {errorMsg && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/40 px-3.5 py-2.5 font-mono text-xs dark:text-rose-200">
          SQL Error: {errorMsg}
        </div>
      )}

      {/* Live Execution Output Tables */}
      {liveTables.length > 0 && (
        <div className="space-y-2">
          {liveTables.map((tbl, idx) => (
            <ResultTableCard key={idx} table={tbl} accent="emerald" />
          ))}
        </div>
      )}

      {/* Expected CBSE Output Toggle */}
      {sqlPayload.expectedOutput && sqlPayload.expectedOutput.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowExpected((s) => !s)}
            className="text-xs font-medium text-cyan-800 hover:text-cyan-950 dark:text-cyan-300 dark:hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
          >
            {showExpected ? 'Hide' : 'Compare with'} Verified CBSE Expected Output Tables (
            {sqlPayload.expectedOutput.length})
          </button>
          {showExpected && (
            <div className="mt-2 space-y-2">
              {sqlPayload.expectedOutput.map((tbl, idx) => (
                <ResultTableCard key={idx} table={tbl} accent="cyan" />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ResultTableCard: React.FC<{
  table: SqlResultTable;
  accent: 'emerald' | 'cyan';
}> = ({ table, accent }) => {
  const borderCls =
    accent === 'emerald'
      ? 'border-emerald-300 dark:border-emerald-500/30'
      : 'border-cyan-300 dark:border-cyan-500/30';
  const hdrCls =
    accent === 'emerald'
      ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-300'
      : 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/35 dark:text-cyan-300';

  return (
    <div className={`rounded-xl border ${borderCls} bg-[var(--study-bg)] overflow-hidden`}>
      {table.partLabel && (
        <div className={`px-3.5 py-1.5 text-xs font-semibold ${hdrCls}`}>
          {table.partLabel}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-[var(--study-border)] bg-[var(--study-panel)] text-[var(--study-ink)]">
            <tr>
              {table.columns.map((c, i) => (
                <th key={i} className="px-3 py-2 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--study-border)] text-[var(--study-ink)]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-[var(--study-panel)]">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-3 py-1.5">
                    {cell === null ? (
                      <span className="text-[var(--study-ink-muted)] italic">NULL</span>
                    ) : (
                      String(cell)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
