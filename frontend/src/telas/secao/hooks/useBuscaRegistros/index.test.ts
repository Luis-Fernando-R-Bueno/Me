// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import type { Registro } from '../../../../dados/lerRegistro'
import useBuscaRegistros from '.'

const registros: Registro[] = [
  { secao: 'posts', slug: 'a', titulo: 'Uma agenda de eventos', data: '2026-12-02', resumo: 'Resumo.', texto: 'Texto.' },
  { secao: 'posts', slug: 'b', titulo: 'Outro post', data: '2026-12-01', resumo: 'Sobre a apostila.', texto: 'Texto.' },
  { secao: 'posts', slug: 'c', titulo: 'Mais um', data: '2026-11-30', resumo: 'Resumo.', texto: 'E se os eventos competissem?' },
]

describe('useBuscaRegistros', () => {
  it('sem busca, traz todos', () => {
    const { result } = renderHook(() => useBuscaRegistros(registros))

    expect(result.current.buscando).toBe(false)
    expect(result.current.achados).toEqual(registros)
  })

  it('acha pelo titulo, pelo resumo ou pelo texto, sem acento e com todas as palavras', () => {
    const { result } = renderHook(() => useBuscaRegistros(registros))

    act(() => result.current.setBusca('EVENTOS'))
    expect(result.current.achados.map(({ slug }) => slug)).toEqual(['a', 'c'])

    act(() => result.current.setBusca('apóstila'))
    expect(result.current.achados.map(({ slug }) => slug)).toEqual(['b'])

    act(() => result.current.setBusca('competissem eventos'))
    expect(result.current.achados.map(({ slug }) => slug)).toEqual(['c'])

    act(() => result.current.setBusca('nada disso'))
    expect(result.current.buscando).toBe(true)
    expect(result.current.achados).toEqual([])

    // So espacos: nao e busca.
    act(() => result.current.setBusca('   '))
    expect(result.current.buscando).toBe(false)
  })
})
