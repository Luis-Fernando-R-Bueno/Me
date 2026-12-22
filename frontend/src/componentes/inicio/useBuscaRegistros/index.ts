import { useState } from 'react'
import { palavrasDaBusca, temTodasAsPalavras } from '../../compartilhado/buscaTexto'
import type { Registro } from '../../registros/lerRegistro'
import { REGISTROS, registrosDaSecao } from '../../registros/registrosDados'
import { SECOES, type Secao } from '../../registros/secoesDados'

export type SecaoBuscada = { secao: Secao; registros: Registro[] }

// A busca da pagina inicial: o texto digitado e, para cada secao, os registros com todas as palavras
// no titulo, no resumo ou no texto. Sem busca, todas as secoes, com todos os registros (a secao
// mostra so os mais recentes); na busca, so as secoes com algum achado. Comeca vazia, igual no build e
// no navegador.
function useBuscaRegistros(registros: Registro[] = REGISTROS) {
  const [busca, setBusca] = useState('')
  const palavras = palavrasDaBusca(busca)
  const buscando = palavras.length > 0

  const secoes: SecaoBuscada[] = SECOES.map((secao) => ({
    secao,
    registros: registrosDaSecao(secao.id, registros).filter(({ titulo, resumo, texto }) =>
      temTodasAsPalavras(`${titulo} ${resumo} ${texto}`, palavras),
    ),
  })).filter(({ registros: achados }) => !buscando || achados.length > 0)

  const total = secoes.reduce((soma, { registros: achados }) => soma + achados.length, 0)

  return { busca, setBusca, buscando, secoes, total }
}

export default useBuscaRegistros
