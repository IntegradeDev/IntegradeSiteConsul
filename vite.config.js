import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `base`
 *
 * Com o pré-render, cada rota vira um arquivo em uma pasta própria
 * (dist/solucoes/index.html, dist/blog/index.html...). Com `base: './'` os
 * assets sairiam relativos (`./assets/x.js`) e quebrariam nessas pastas
 * (resolveriam para /solucoes/assets/x.js). Por isso o padrão agora é `/`.
 *
 * Para publicar em subcaminho (ex.: preview do Hub em /demonstracao/<uuid>/),
 * gere o build com BASE_PATH=/demonstracao/<uuid>/ — o roteador usa o mesmo
 * valor como basename.
 */
const base = process.env.BASE_PATH || '/';

const agora = new Date();
const mesBuild = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}`;

export default defineConfig({
  base,
  plugins: [react()],
  define: {
    // Mês do build: valor idêntico no pré-render e no navegador (calculadora).
    __BUILD_MES__: JSON.stringify(mesBuild),
  },
  server: {
    host: true,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  },
});
