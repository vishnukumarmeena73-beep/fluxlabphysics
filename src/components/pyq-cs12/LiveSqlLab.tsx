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
      <details className="rounded-xl border border-slate-700/80 bg-slate-950/80 overflow-hidden">
        <summary className="cursor-pointer px-3.5 py-2.5 text-xs font-mono text-cyan-300 hover:bg-slate-900/80">
          Schema &amp; Sample Data ({sqlPayload.databaseName ?? 'SQLite / MySQL Sandbox'})
        </summary>
        <div className="border-t border-slate-800 p-3 space-y-2 font-mono text-[11px] text-slate-300 overflow-x-auto">
          <pre className="whitespace-pre-wrap text-cyan-200/90">{sqlPayload.sqlSchema}</pre>
          <pre className="whitespace-pre-wrap text-slate-400">{sqlPayload.sampleRows}</pre>
        </div>
      </details>

      {/* Interactive SQL Editor */}
      <div className="rounded-xl border border-sky-500/30 bg-slate-950/95 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-sky-950/30 px-3.5 py-2">
          <span className="font-mono text-xs text-sky-300">
            Live Browser SQL Runner (sql.js)
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {sqlPayload.expectedQuery.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuery(q)}
                className="rounded-md bg-slate-800 px-2 py-1 font-mono text-[11px] text-slate-300 hover:bg-slate-700"
                title={q}
              >
                Load Q{idx + 1}
              </button>
            ))}
            <button
              type="button"
              disabled={running}
              onClick={handleRunSql}
              className="rounded-md bg-sky-500 px-3 py-1 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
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
          className="w-full resize-y bg-slate-950 p-3.5 font-mono text-xs sm:text-sm text-sky-100 focus:outline-none"
          placeholder="Write your SQL query here..."
        />

        {sqlPayload.dialectNote && (
          <div className="border-t border-slate-800/80 px-3.5 py-1.5 text-[11px] text-amber-300/90 bg-amber-950/20">
            Note: {sqlPayload.dialectNote}
          </div>
        )}
      </div>

      {/* Live Execution Error */}
      {errorMsg && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 font-mono text-xs text-rose-200">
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
            className="text-xs font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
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
  const borderCls = accent === 'emerald' ? 'border-emerald-500/30' : 'border-cyan-500/30';
  const hdrCls =
    accent === 'emerald'
      ? 'bg-emerald-950/30 text-emerald-300'
      : 'bg-cyan-950/30 text-cyan-300';

  return (
    <div className={`rounded-xl border ${borderCls} bg-slate-950/90 overflow-hidden`}>
      {table.partLabel && (
        <div className={`px-3.5 py-1.5 text-xs font-semibold ${hdrCls}`}>
          {table.partLabel}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-slate-800 bg-slate-900/80 text-slate-300">
            <tr>
              {table.columns.map((c, i) => (
                <th key={i} className="px-3 py-2 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-slate-200">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-900/50">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-3 py-1.5">
                    {cell === null ? <span className="text-slate-500 italic">NULL</span> : String(cell)}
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
