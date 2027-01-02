import type { VirtualFile } from '../../types/pyq-cs12';

const PYODIDE_VERSION = 'v0.27.4';
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  error: string | null;
  durationMs: number;
}

interface PyodideInstance {
  FS: {
    writeFile: (path: string, data: string, opts?: { encoding?: string }) => void;
    mkdirTree?: (path: string) => void;
  };
  globals: {
    set: (name: string, value: unknown) => void;
    delete: (name: string) => void;
  };
  runPythonAsync: (code: string) => Promise<unknown>;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

let scriptLoaderPromise: Promise<NonNullable<Window['loadPyodide']>> | null = null;
let pyodideInstancePromise: Promise<PyodideInstance> | null = null;
let pyodideReady = false;

export function isPyodideReady(): boolean {
  return pyodideReady;
}

function loadPyodideScript(): Promise<NonNullable<Window['loadPyodide']>> {
  if (typeof window !== 'undefined' && window.loadPyodide) {
    return Promise.resolve(window.loadPyodide);
  }
  if (scriptLoaderPromise) return scriptLoaderPromise;

  scriptLoaderPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PYODIDE_SCRIPT_URL}"]`
    );
    if (existing && window.loadPyodide) {
      resolve(window.loadPyodide);
      return;
    }

    const script = document.createElement('script');
    script.src = PYODIDE_SCRIPT_URL;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => {
      if (window.loadPyodide) {
        resolve(window.loadPyodide);
      } else {
        scriptLoaderPromise = null;
        reject(new Error('Pyodide script loaded without exposing window.loadPyodide.'));
      }
    };
    script.onerror = () => {
      scriptLoaderPromise = null;
      script.remove();
      reject(new Error('Failed to load Pyodide (Python 3 WASM) from jsDelivr CDN.'));
    };
    document.head.appendChild(script);
  });

  return scriptLoaderPromise;
}

async function getPyodide(): Promise<PyodideInstance> {
  if (pyodideInstancePromise) return pyodideInstancePromise;

  pyodideInstancePromise = (async () => {
    const loadPyodide = await loadPyodideScript();
    const pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });
    pyodideReady = true;
    return pyodide;
  })().catch((err) => {
    pyodideInstancePromise = null;
    pyodideReady = false;
    throw err;
  });

  return pyodideInstancePromise;
}

const RUNNER_PYTHON = `
import builtins as __fl_builtins
import contextlib as __fl_contextlib
import io as __fl_io
import json as __fl_json
import traceback as __fl_traceback
import js as __fl_js

def __fl_run__(__fl_source__):
    __fl_out__ = __fl_io.StringIO()
    __fl_err__ = __fl_io.StringIO()
    __fl_error__ = None
    __fl_orig_input__ = __fl_builtins.input

    def __fl_browser_input__(prompt=''):
        text = '' if prompt is None else str(prompt)
        res = __fl_js.prompt(text)
        return '' if res is None else str(res)

    __fl_builtins.input = __fl_browser_input__
    __fl_ns__ = {'__name__': '__main__', '__builtins__': __fl_builtins}
    try:
        with __fl_contextlib.redirect_stdout(__fl_out__), __fl_contextlib.redirect_stderr(__fl_err__):
            exec(compile(__fl_source__, '<fluxlab_cs12>', 'exec'), __fl_ns__)
    except SystemExit as exc:
        code = exc.code
        if code not in (None, 0):
            __fl_err__.write(f'SystemExit: {code}\\n')
    except BaseException:
        __fl_error__ = __fl_traceback.format_exc()
    finally:
        __fl_builtins.input = __fl_orig_input__

    return __fl_json.dumps({
        'stdout': __fl_out__.getvalue(),
        'stderr': __fl_err__.getvalue(),
        'error': __fl_error__,
    })

__fl_run__(__fluxlab_user_code__)
`;

export async function runPythonInBrowser(
  code: string,
  sampleFiles?: VirtualFile[]
): Promise<PythonRunResult> {
  const pyodide = await getPyodide();

  // Mount text / csv sample files into Pyodide's virtual filesystem
  if (sampleFiles && sampleFiles.length > 0) {
    for (const file of sampleFiles) {
      if (file.fileType === 'binary_spec') continue;
      const slashIdx = file.filename.lastIndexOf('/');
      if (slashIdx > 0 && pyodide.FS.mkdirTree) {
        pyodide.FS.mkdirTree(file.filename.slice(0, slashIdx));
      }
      pyodide.FS.writeFile(file.filename, file.content, { encoding: 'utf8' });
    }
  }

  const startedAt = performance.now();
  pyodide.globals.set('__fluxlab_user_code__', code);
  try {
    const raw = await pyodide.runPythonAsync(RUNNER_PYTHON);
    const durationMs = Math.max(0, Math.round(performance.now() - startedAt));
    const parsed = JSON.parse(String(raw)) as {
      stdout: string;
      stderr: string;
      error: string | null;
    };
    return {
      stdout: parsed.stdout ?? '',
      stderr: parsed.stderr ?? '',
      error: parsed.error ?? null,
      durationMs,
    };
  } catch (err) {
    const durationMs = Math.max(0, Math.round(performance.now() - startedAt));
    return {
      stdout: '',
      stderr: '',
      error: err instanceof Error ? err.message : String(err),
      durationMs,
    };
  } finally {
    try {
      pyodide.globals.delete('__fluxlab_user_code__');
    } catch {
      // Ignore cleanup error if runtime reset
    }
  }
}
