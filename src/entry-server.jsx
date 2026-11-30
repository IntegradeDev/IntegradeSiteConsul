import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';
import { headHtml, headPara, rotasDoSite } from './seo/meta.js';
import { postsPublicados } from './blog/posts.js';
import { SITE } from './site.config.js';

/* Entrada do pré-render (só roda no build, em Node). Renderiza a MESMA
   árvore do navegador para uma URL e devolve o HTML do corpo e do <head>. */

export function render(url) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  );
  const head = headPara(url);
  return { html, head: headHtml(head), status: head.status };
}

export { rotasDoSite, postsPublicados, SITE };
