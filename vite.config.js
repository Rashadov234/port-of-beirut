import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite settings. The defaults suit a page served from the root of its domain.
// If the page will live under a sub-path (e.g. https://example.org/port/),
// add `base: '/port/'` here so the built CSS and JS files are found.
export default defineConfig({
  plugins: [react()],
});
