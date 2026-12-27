import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import Dashboard from './Pages/Dashboard.jsx';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('AetherOS page render failed:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', padding: 24, background: '#090a0c', color: '#f4f4f5', fontFamily: 'system-ui, sans-serif' }}>
          <h1 style={{ fontSize: 22, marginBottom: 8 }}>AetherOS could not render</h1>
          <p style={{ color: '#a1a1aa', maxWidth: 420, lineHeight: 1.6 }}>The application loaded, but the dashboard encountered an error. Please reload this page.</p>
        </main>
      );
    }

    return this.props.children;
  }
}

createInertiaApp({
  resolve: (name) => {
    const pages = { Dashboard };
    const page = pages[name];

    if (!page) {
      throw new Error(`Unknown AetherOS page: ${name}`);
    }

    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      <AppErrorBoundary>
        <App {...props} />
      </AppErrorBoundary>
    );
  },
  progress: { color: '#a3a3a3' },
}).catch((error) => {
  console.error('AetherOS startup failed:', error);

  const mount = document.getElementById('app');
  if (mount) {
    mount.replaceChildren();

    const fallback = document.createElement('main');
    fallback.style.cssText = 'min-height:100vh;display:grid;place-content:center;padding:24px;background:#090a0c;color:#f4f4f5;font-family:system-ui,sans-serif';

    const title = document.createElement('h1');
    title.textContent = 'AetherOS could not start';

    const detail = document.createElement('p');
    detail.style.cssText = 'color:#a1a1aa;max-width:420px;line-height:1.6';
    detail.textContent = 'The application failed to initialize. Please reload this page.';

    fallback.append(title, detail);
    mount.append(fallback);
  }
});
