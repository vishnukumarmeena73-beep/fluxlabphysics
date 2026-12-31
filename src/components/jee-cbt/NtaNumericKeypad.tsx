import React from 'react';
import { Delete } from 'lucide-react';

interface NtaNumericKeypadProps {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
}

const KEYS_ROW_1 = ['7', '8', '9'];
const KEYS_ROW_2 = ['4', '5', '6'];
const KEYS_ROW_3 = ['1', '2', '3'];

export const NtaNumericKeypad: React.FC<NtaNumericKeypadProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  const appendChar = (ch: string) => {
    if (disabled) return;
    if (ch === '.') {
      if (value.includes('.')) return;
      onChange(value === '' || value === '-' ? `${value}0.` : `${value}.`);
      return;
    }
    if (ch === '-') {
      if (value.startsWith('-')) {
        onChange(value.slice(1));
      } else {
        onChange(`-${value}`);
      }
      return;
    }
    if (value.length >= 16) return;
    onChange(`${value}${ch}`);
  };

  const handleBackspace = () => {
    if (disabled || !value) return;
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    if (disabled) return;
    onChange('');
  };

  const btnBase =
    'h-11 rounded border border-slate-300 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-900 font-bold text-base tabular-nums shadow-[0_1px_0_rgba(0,0,0,0.06)] transition-colors cursor-pointer select-none disabled:opacity-50';

  return (
    <div className="space-y-3 max-w-xs">
      <div className="space-y-1.5">
        <label
          htmlFor="nta-numerical-input"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Numerical Value Response
        </label>
        <input
          id="nta-numerical-input"
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => {
            const sanitized = e.target.value.replace(/[^0-9.\-]/g, '');
            // Allow at most one leading '-' and one '.'
            const cleaned = sanitized
              .replace(/(?!^)-/g, '')
              .replace(/(\..*)\./g, '$1');
            onChange(cleaned.slice(0, 16));
          }}
          placeholder="Enter numerical value"
          disabled={disabled}
          className="w-full px-3.5 py-2.5 rounded border-2 border-slate-300 focus:border-blue-600 focus:outline-none bg-white text-slate-900 font-mono text-base font-semibold tabular-nums"
        />
      </div>

      {/* Authentic NTA On-Screen Numeric Keypad */}
      <div
        className="rounded-md border border-slate-300 bg-slate-100 p-2.5 space-y-2 shadow-inner"
        aria-label="On-screen numeric keypad"
      >
        <div className="grid grid-cols-3 gap-1.5">
          {KEYS_ROW_1.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => appendChar(k)}
              className={btnBase}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {KEYS_ROW_2.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => appendChar(k)}
              className={btnBase}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {KEYS_ROW_3.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => appendChar(k)}
              className={btnBase}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => appendChar('-')}
            className={btnBase}
            title="Toggle minus sign"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => appendChar('0')}
            className={btnBase}
          >
            0
          </button>
          <button
            type="button"
            onClick={() => appendChar('.')}
            className={btnBase}
            title="Decimal point"
          >
            .
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          <button
            type="button"
            onClick={handleBackspace}
            className="h-10 rounded border border-slate-300 bg-slate-200 hover:bg-slate-300 active:bg-slate-400/50 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Delete className="w-3.5 h-3.5" aria-hidden="true" />
            Backspace
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="h-10 rounded border border-rose-300 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 text-rose-800 text-xs font-bold transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 leading-snug">
        Marking: <strong>+4</strong> for correct, <strong>−1</strong> for incorrect,{' '}
        <strong>0</strong> if unattempted. Numerical tolerance: ±0.01.
      </p>
    </div>
  );
};
