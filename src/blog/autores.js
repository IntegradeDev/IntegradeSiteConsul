/* Autores do blog. O `id` é o valor usado no front matter (`autor:`).

   Nenhum autor real foi cadastrado ainda: nome, foto e registro profissional
   (ex.: CRC, CREA, CNAI, IBAPE) precisam vir da Integrade — não preencher com
   dados presumidos. A foto vai em public/images/autores/. */

export const AUTORES = {
  'a-definir': {
    nome: '',
    cargo: '',
    registro: '',
    foto: '',
    bio: '',
  },
}

export function autorPorId(id) {
  return AUTORES[id] || null
}
