import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { assertValidPort } from './src/data/validatePort.js';

/*
 * Which port this build is for.
 *
 * Set the HARBOUR environment variable to the name of a file in src/ports/
 * (without .json). It defaults to Beirut.
 *   macOS / Linux / Git Bash:  HARBOUR=tripoli npm run build
 *   PowerShell:                $env:HARBOUR='tripoli'; npm run build
 *   Vercel:                    Project → Settings → Environment Variables → HARBOUR = tripoli
 */
const HARBOUR = process.env.HARBOUR || 'beirut';
const portFile = fileURLToPath(new URL(`./src/ports/${HARBOUR}.json`, import.meta.url));

if (!existsSync(portFile)) {
  throw new Error(`HARBOUR is "${HARBOUR}", but there is no file src/ports/${HARBOUR}.json.`);
}

// Check the port file before building, so mistakes stop the build with a clear message.
const port = JSON.parse(readFileSync(portFile, 'utf8'));
assertValidPort(port, `src/ports/${HARBOUR}.json`);

// Vite settings. The defaults suit a page served from the root of its domain.
// If the page will live under a sub-path (e.g. https://example.org/port/),
// add `base: '/port/'` here so the built CSS and JS files are found.
export default defineConfig({
  plugins: [
    react(),
    {
      // Puts the port's page title into index.html (<title>%PAGE_TITLE%</title>).
      name: 'port-page-title',
      transformIndexHtml: (html) => html.replace('%PAGE_TITLE%', port.text.en.pageTitle),
    },
  ],
  resolve: {
    // `import port from '@port'` (in src/data/portData.js) loads the chosen port's JSON.
    alias: { '@port': portFile },
  },
});
