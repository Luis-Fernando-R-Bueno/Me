// Roda antes de cada arquivo de teste (setupFiles no vite.config.js).
//
// Os testes de funcoes puras (*.test.ts) rodam no Node. Os de telas e hooks (*.test.tsx) rodam num
// navegador simulado (jsdom), que nao tem tudo o que o site usa; aqui ficam as pecas que faltam,
// sem comportamento: o suficiente para as telas abrirem.
import '@testing-library/jest-dom/vitest'

if (typeof window !== 'undefined') {
  // Preferencias do sistema (ex.: "menos movimento"): nenhuma ligada.
  window.matchMedia ??= (consulta: string) =>
    ({
      matches: false,
      media: consulta,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList

  // O jsdom nao rola a pagina; a rolagem vira um "nao faz nada".
  window.scrollTo = () => {}
  Element.prototype.scrollIntoView = () => {}
}

afterEach(() => {
  // Cada teste comeca sem o que o anterior guardou no navegador.
  if (typeof localStorage !== 'undefined') {
    localStorage.clear()
  }
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.clear()
  }
})
