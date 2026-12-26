import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { PhysicsThemeProvider } from './context/PhysicsThemeContext.tsx';
import { getMinimalBootDatabase } from './data/dataLoader.ts';
import { initAnalytics } from './utils/analytics.ts';
import './index.css';

declare global {
  interface Window {
    __PHYSICS_CORE_MASTER_DB__?: ReturnType<typeof getMinimalBootDatabase>;
    __initPhysicsCoreWithMasterDB__?: (dbBundle: Record<string, unknown>) => void;
  }
}

initAnalytics();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Fail silently in unsupported/private browsing modes
    });
  });
}

const bootDb = getMinimalBootDatabase();
window.__PHYSICS_CORE_MASTER_DB__ = bootDb;
if (typeof window.__initPhysicsCoreWithMasterDB__ === 'function') {
  window.__initPhysicsCoreWithMasterDB__(bootDb);
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <BrowserRouter>
      <PhysicsThemeProvider>
        <App />
      </PhysicsThemeProvider>
    </BrowserRouter>,
  );
}
