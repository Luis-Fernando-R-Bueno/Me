import { useState } from 'react'
import { palavrasDaBusca, temTodasAsPalavras } from '../../utils/buscaTexto'
import type { Registro } from '../../../../dados/lerRegistro'

// A busca numa lista de registros (a de uma secao): o texto digitado e os registros com todas as
// palavras no titulo, no resumo ou no texto, em qualquer ordem, sem diferenca de acentos e de
// maiusculas. Sem busca, todos. Comeca vazia, igual no build e no navegador.
function useBuscaRegistros(registros: Registro[]) {
  const [busca, setBusca] = useState('')
  const palavras = palavrasDaBusca(busca)
  const buscando = palavras.length > 0
  const achados = buscando
    ? registros.filter(({ titulo, resumo, texto }) => temTodasAsPalavras(`${titulo} ${resumo} ${texto}`, palavras))
    : registros

  return { busca, setBusca, buscando, achados }
}

export default useBuscaRegistros
