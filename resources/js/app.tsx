import '../css/app.css';
import '@oddbird/popover-polyfill';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import type { ComponentType } from 'react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { initTheme } from './Lib/theme';

type PageModule = { default: ComponentType };

initTheme();

createInertiaApp({
  resolve: (name) =>
    resolvePageComponent<PageModule>(`./Pages/${name}.tsx`, import.meta.glob<PageModule>('./Pages/**/*.tsx')).then(
      (page) => page.default
    ),
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
  progress: { color: '#f6ce46' }
});
