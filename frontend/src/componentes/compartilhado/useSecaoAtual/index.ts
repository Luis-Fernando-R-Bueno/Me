import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Qual parte da pagina esta na tela, para o sumario marcar. Veio do useSecaoAtual do Divulga, com
// duas diferencas: recebe so os ids das partes (o sumario da pagina inicial muda com a busca) e so
// mede depois de o React assumir a pagina, porque o HTML gerado no build nao sabe a rolagem.

// Linha imaginaria, em fracao da altura da janela: a parte passa a ser a atual quando o topo dela
// chega nessa linha. Fica abaixo do menu fixo, entao uma parte aberta pela ancora (que para logo
// abaixo do menu) ja conta como atual.
const LINHA_DA_PARTE = 0.4

// Folga, em pixels, para considerar que a rolagem chegou ao fim da pagina.
const FOLGA_FIM_DA_PAGINA = 2

// Tempo sem eventos de rolagem para considerar que a rolagem ate a ancora terminou.
const PAUSA_FIM_DA_ROLAGEM_MS = 150

// A ultima parte cujo topo ja passou da linha; no fim da pagina, a ultima de todas.
function parteNaLinha(ids: string[]): string | null {
  const linha = window.innerHeight * LINHA_DA_PARTE
  const raiz = document.documentElement
  const noFim = window.innerHeight + window.scrollY >= raiz.scrollHeight - FOLGA_FIM_DA_PAGINA
  let atual: string | null = null

  for (const id of ids) {
    const elemento = document.getElementById(id)
    if (elemento && (noFim || elemento.getBoundingClientRect().top <= linha)) {
      atual = id
    }
  }
  return atual
}

// A parte da ancora do endereco (ex.: #inicio-posts), quando ela e uma das partes.
function parteDaAncora(ids: string[], hash: string): string | null {
  if (!hash) {
    return null
  }
  const id = decodeURIComponent(hash.slice(1))
  return ids.includes(id) ? id : null
}

// O id da parte na tela, ou null antes da primeira (e no primeiro desenho, igual ao do build).
// Acompanha a rolagem e o tamanho da janela, no maximo uma vez por quadro. Indo por um link ate uma
// ancora, a pagina rola suavemente e passa pelas partes do caminho: para o sumario nao "andar" por
// elas, a parte de destino vale desde o clique e fica fixa ate a rolagem parar.
function useSecaoAtual(ids: string[]): string | null {
  // `key` muda a cada navegacao, inclusive ao clicar de novo no mesmo link.
  const { hash, key } = useLocation()
  // A parte medida e a navegacao em que foi medida; sem chave, ainda nao mediu.
  const [medida, setMedida] = useState<{ chave: string; id: string | null }>({ chave: '', id: null })
  // As partes como texto, para o efeito so recomecar quando elas mudam de verdade.
  const partes = ids.join('\n')

  useEffect(() => {
    const lista = partes ? partes.split('\n') : []
    let quadro = 0
    let espera = 0
    let destino = parteDaAncora(lista, hash)

    function agendarAtualizacao() {
      if (quadro) {
        return
      }
      quadro = requestAnimationFrame(() => {
        quadro = 0
        const id = destino ?? parteNaLinha(lista)
        setMedida((anterior) => (anterior.chave === key && anterior.id === id ? anterior : { chave: key, id }))
      })
    }

    // Enquanto houver destino, cada evento de rolagem adia o fim; sem eventos por um tempo, a rolagem
    // parou, o destino sai e a medida volta a valer.
    function soltarDestinoQuandoParar() {
      window.clearTimeout(espera)
      espera = window.setTimeout(() => {
        destino = null
        agendarAtualizacao()
      }, PAUSA_FIM_DA_ROLAGEM_MS)
    }

    function aoMudarPosicao() {
      if (destino) {
        soltarDestinoQuandoParar()
      } else {
        agendarAtualizacao()
      }
    }

    agendarAtualizacao()
    if (destino) {
      soltarDestinoQuandoParar()
    }
    window.addEventListener('scroll', aoMudarPosicao, { passive: true })
    window.addEventListener('resize', aoMudarPosicao)

    return () => {
      cancelAnimationFrame(quadro)
      window.clearTimeout(espera)
      window.removeEventListener('scroll', aoMudarPosicao)
      window.removeEventListener('resize', aoMudarPosicao)
    }
  }, [partes, hash, key])

  // Antes da primeira medida, nada: o mesmo do HTML gerado no build.
  if (medida.chave === '') {
    return null
  }
  // Logo depois de navegar ate uma ancora, antes da medida desta navegacao, ja vale o destino.
  if (medida.chave !== key) {
    return parteDaAncora(ids, hash) ?? medida.id
  }
  // Uma parte que saiu (a busca escondeu a secao) deixa de valer.
  return medida.id !== null && ids.includes(medida.id) ? medida.id : null
}

export default useSecaoAtual
