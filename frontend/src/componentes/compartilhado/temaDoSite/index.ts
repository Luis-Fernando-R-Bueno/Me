import { useSyncExternalStore } from 'react'

// O tema claro ou escuro do site. A classe "tema-escuro" no <html> troca as cores de base
// (estilos/global.css). Sem escolha da pessoa, o site segue o sistema; a escolha (botaoTema) fica
// guardada no navegador e vale tambem nas outras guias abertas. Antes de a pagina aparecer, quem poe a
// classe e o public/tema.js, com a mesma classe e a mesma chave daqui: ao mudar uma, mude a outra.
export const CLASSE_TEMA_ESCURO = 'tema-escuro'
export const CHAVE_DO_TEMA = 'tema'
const CONSULTA_SISTEMA_ESCURO = '(prefers-color-scheme: dark)'

export type Tema = 'claro' | 'escuro'

// A escolha guardada, ou nada. Sem acesso ao armazenamento (alguns modos privados), vale o sistema.
export function temaEscolhido(): Tema | null {
  try {
    const valor = localStorage.getItem(CHAVE_DO_TEMA)
    return valor === 'claro' || valor === 'escuro' ? valor : null
  } catch {
    return null
  }
}

export function temaDoSistema(): Tema {
  return window.matchMedia(CONSULTA_SISTEMA_ESCURO).matches ? 'escuro' : 'claro'
}

const ouvintes = new Set<() => void>()

function aplicar(tema: Tema) {
  document.documentElement.classList.toggle(CLASSE_TEMA_ESCURO, tema === 'escuro')
  ouvintes.forEach((ouvinte) => ouvinte())
}

// A escolha da pessoa: troca as cores na hora e fica guardada para as proximas visitas.
export function escolherTema(tema: Tema) {
  try {
    localStorage.setItem(CHAVE_DO_TEMA, tema)
  } catch {
    // Sem armazenamento, a escolha vale ate a pagina fechar.
  }
  aplicar(tema)
}

function temaAtual(): Tema {
  return document.documentElement.classList.contains(CLASSE_TEMA_ESCURO) ? 'escuro' : 'claro'
}

// Enquanto alguem acompanha o tema: sem escolha guardada, o site muda junto com o sistema; e uma
// escolha feita em outra guia chega a esta.
function acompanhar(ouvinte: () => void) {
  ouvintes.add(ouvinte)
  const sistema = window.matchMedia(CONSULTA_SISTEMA_ESCURO)
  const seguirSistema = () => {
    if (!temaEscolhido()) aplicar(temaDoSistema())
  }
  const seguirOutraGuia = (evento: StorageEvent) => {
    if (evento.key === CHAVE_DO_TEMA || evento.key === null) aplicar(temaEscolhido() ?? temaDoSistema())
  }
  sistema.addEventListener('change', seguirSistema)
  window.addEventListener('storage', seguirOutraGuia)
  return () => {
    ouvintes.delete(ouvinte)
    sistema.removeEventListener('change', seguirSistema)
    window.removeEventListener('storage', seguirOutraGuia)
  }
}

// O tema em uso. A pagina gerada no build sai no claro, e o React so passa para o tema de verdade
// depois de assumir a pagina, sem achar diferenca entre o HTML e o que ele desenharia.
export function useTema(): Tema {
  return useSyncExternalStore(acompanhar, temaAtual, () => 'claro')
}
