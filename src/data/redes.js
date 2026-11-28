/* Redes sociais — fonte única para os ícones do rodapé e para o `sameAs` do
   schema.org.

   Preencha com a URL completa do perfil oficial (ex.: 'https://www.linkedin.com/company/...').
   Campo vazio = o ícone não aparece e a rede não entra nos dados estruturados.
   Não preencha com URLs que não tenham sido confirmadas. */

export const REDES = {
  linkedin: '',
  instagram: '',
  facebook: '',
  youtube: '',
}

export const ROTULOS_REDES = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
}

/* Lista apenas as redes preenchidas, na ordem acima. */
export function redesAtivas() {
  return Object.entries(REDES)
    .filter(([, url]) => typeof url === 'string' && url.trim() !== '')
    .map(([id, url]) => ({ id, url: url.trim(), rotulo: ROTULOS_REDES[id] || id }))
}
