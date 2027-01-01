import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Data da última mudança de conteúdo (último commit em src/, public/ ou
// index.html), exibida no rodapé. Sem git no build, usa a data do build.
function lastUpdated() {
  try {
    const date = execSync('git log -1 --format=%cs -- src public index.html', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (date) return date;
  } catch { /* segue para a data do build */ }
  return new Date().toISOString().slice(0, 10);
}

export default defineConfig({
  define: { __LAST_UPDATED__: JSON.stringify(lastUpdated()) },
  plugins: [vue()],
  root: '.',
  build: {
    outDir: 'dist',
  },
  server: {
    open: false,
  },
});
