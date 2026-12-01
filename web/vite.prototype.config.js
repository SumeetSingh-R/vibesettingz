// Builds the clickable prototype: the same screens as the live site, started from src/demo/main.jsx so
// that a stand-in backend answers everything. Paths are relative, because the prototype is hosted as a
// folder of files rather than at the root of a site. Output: web/dist-prototype (index.html plus its files).
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { renameSync } from 'node:fs';

const root = fileURLToPath(new URL('.', import.meta.url));
const reactRouter = fileURLToPath(new URL('./src/lib/router.vite.jsx', import.meta.url));

export default defineConfig({
  root,
  base: './',
  publicDir: fileURLToPath(new URL('../public', import.meta.url)),
  plugins: [
    react(),
    // The screens move between pages through src/lib/router.jsx, which is written for Next.js.
    // The prototype has no Next.js, so it gets the React Router version of the same names.
    { name: 'prototype-router', enforce: 'pre', resolveId(source, importer) { return importer && /(^|\/)lib\/router\.jsx$|^\.\/router\.jsx$/.test(source) && !importer.endsWith('router.vite.jsx') ? reactRouter : null; } },
    { name: 'prototype-index', closeBundle() { renameSync(`${root}dist-prototype/prototype.html`, `${root}dist-prototype/index.html`); } },
  ],
  build: { outDir: 'dist-prototype', emptyOutDir: true, rollupOptions: { input: `${root}prototype.html` } },
});
