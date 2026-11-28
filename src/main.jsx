import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { installAssetUrlGuard } from './lib/assetUrl.js';
import { instalarMedicaoDeCliques } from './lib/track.js';

/* Ponto de entrada no navegador.

   O build pré-renderiza cada rota em HTML (scripts/prerender.mjs). Quando o
   HTML já vem com o conteúdo, o React só "hidrata" (assume o que já está na
   tela); em desenvolvimento, sem pré-render, ele monta do zero.

   `basename` segue o `base` do Vite (BASE_PATH no build), para o site
   funcionar também publicado em subcaminho. */

const base = import.meta.env.BASE_URL || '/';
const basename = base.startsWith('/') ? base.replace(/\/$/, '') || '/' : '/';

const container = document.getElementById('root');

installAssetUrlGuard();
instalarMedicaoDeCliques();

const arvore = (
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (container.firstElementChild) hydrateRoot(container, arvore);
else createRoot(container).render(arvore);
