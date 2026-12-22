// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { CHAVE_DO_TEMA, CLASSE_TEMA_ESCURO, escolherTema, temaEscolhido, useTema } from '.'

const raiz = document.documentElement

afterEach(() => {
  raiz.classList.remove(CLASSE_TEMA_ESCURO)
})

describe('temaDoSite', () => {
  it('a escolha poe ou tira a classe do <html> e fica guardada', () => {
    escolherTema('escuro')
    expect(raiz).toHaveClass(CLASSE_TEMA_ESCURO)
    expect(localStorage.getItem(CHAVE_DO_TEMA)).toBe('escuro')

    escolherTema('claro')
    expect(raiz).not.toHaveClass(CLASSE_TEMA_ESCURO)
    expect(temaEscolhido()).toBe('claro')
  })

  it('sem escolha, ou com um valor estranho guardado, nao ha tema escolhido', () => {
    expect(temaEscolhido()).toBeNull()
    localStorage.setItem(CHAVE_DO_TEMA, 'roxo')
    expect(temaEscolhido()).toBeNull()
  })

  it('o hook acompanha a troca', () => {
    const { result } = renderHook(() => useTema())
    expect(result.current).toBe('claro')

    act(() => escolherTema('escuro'))
    expect(result.current).toBe('escuro')
  })

  it('uma escolha feita em outra guia chega a esta', () => {
    const { result } = renderHook(() => useTema())

    act(() => {
      localStorage.setItem(CHAVE_DO_TEMA, 'escuro')
      window.dispatchEvent(new StorageEvent('storage', { key: CHAVE_DO_TEMA }))
    })
    expect(result.current).toBe('escuro')
    expect(raiz).toHaveClass(CLASSE_TEMA_ESCURO)
  })
})
