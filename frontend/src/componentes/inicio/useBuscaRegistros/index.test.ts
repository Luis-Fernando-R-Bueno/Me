// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import type { Registro } from '../../registros/lerRegistro'
import useBuscaRegistros from '.'

const registros: Registro[] = [
  { secao: 'posts', slug: 'a', titulo: 'Uma agenda de eventos', data: '2026-12-02', resumo: 'Resumo.', texto: 'Texto.' },
  { secao: 'posts', slug: 'b', titulo: 'Outro post', data: '2026-12-01', resumo: 'Sobre a apostila.', texto: 'Texto.' },
  { secao: 'shower-thought', slug: 'c', titulo: 'Uma ideia', data: '2026-12-01', resumo: 'Resumo.', texto: 'E se os eventos competissem?' },
]

describe('useBuscaRegistros', () => {
  it('sem busca, traz as duas secoes com todos os registros', () => {
    const { result } = renderHook(() => useBuscaRegistros(registros))

    expect(result.current.buscando).toBe(false)
    expect(result.current.secoes.map(({ secao, registros: achados }) => [secao.id, achados.length])).toEqual([
      ['posts', 2],
      ['shower-thought', 1],
    ])
  })

  it('acha pelo titulo, pelo resumo ou pelo texto, sem acento, e esconde a secao sem achado', () => {
    const { result } = renderHook(() => useBuscaRegistros(registros))

    act(() => result.current.setBusca('EVENTOS'))
    expect(result.current.total).toBe(2)

    act(() => result.current.setBusca('apóstila'))
    expect(result.current.secoes.map(({ secao }) => secao.id)).toEqual(['posts'])
    expect(result.current.total).toBe(1)

    act(() => result.current.setBusca('nada disso'))
    expect(result.current.secoes).toEqual([])
  })
})
