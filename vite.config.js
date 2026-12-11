import { defineConfig } from 'vite';

// Use a relative base so the site works on GitHub Pages project sites
// (https://<user>.github.io/<repo>/) without changing paths.
// If you prefer an absolute project base, set: base: '/your-repo-name/'
export default defineConfig({
  base: './',
  server: {
    open: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 700,
  },
});
