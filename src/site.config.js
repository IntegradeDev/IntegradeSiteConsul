/* Configuração do site — fonte única para domínio, marca e verificações.

   SITE_URL: o domínio sem "www" responde 308 para o "www" (configuração do
   domínio na Vercel), por isso o endereço canônico é o com "www". */

export const SITE = {
  url: 'https://www.integradeconsulting.com.br',
  nome: 'Integrade Consulting',
  idioma: 'pt-BR',
  locale: 'pt_BR',
  imagemPadrao: '/images/Logo_integrade_Consulting-Horizontal.png',
  logo: '/images/Logo_integrade_Consulting-Horizontal.png',

  /* Marca-mãe (guarda-chuva). Usada no rodapé e no schema.org
     (parentOrganization). */
  marcaMae: {
    nome: 'Integrade',
    url: 'https://www.integrade.com.br',
  },

  /* Google Search Console — cole aqui SÓ o valor do atributo content da meta
     tag de verificação (ex.: 'abc123...'). Vazio = a meta tag não é gerada. */
  googleSiteVerification: '',
}

/* Monta uma URL absoluta a partir de um caminho do site. */
export function urlAbsoluta(caminho = '/') {
  if (/^https?:\/\//.test(caminho)) return caminho
  return SITE.url + (caminho.startsWith('/') ? caminho : `/${caminho}`)
}
