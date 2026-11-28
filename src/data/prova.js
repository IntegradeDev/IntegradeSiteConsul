import { EMPRESA } from './empresa.js'
import { LOCALIDADES } from './atuacao.js'
import { SETORES } from '../pages/Clientes.jsx'

/* Números de prova social — calculados das MESMAS listas que alimentam a
   página /clientes e o mapa de atuação. Nada é digitado à mão aqui: se a
   lista de clientes mudar, os números mudam junto. */

export function numerosDeProva() {
  const organizacoes = SETORES.reduce((soma, s) => soma + s.clientes.length, 0)
  const ufs = new Set(LOCALIDADES.map((l) => l.uf)).size
  return [
    { valor: `Desde ${EMPRESA.fundacao}`, rotulo: 'em controle patrimonial e avaliações' },
    { valor: `+${organizacoes}`, rotulo: 'organizações atendidas' },
    { valor: String(ufs), rotulo: 'estados + DF com projetos realizados' },
    { valor: String(SETORES.length), rotulo: 'setores de atuação' },
  ]
}
