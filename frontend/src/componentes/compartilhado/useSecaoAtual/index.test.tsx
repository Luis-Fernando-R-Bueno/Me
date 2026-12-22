// @vitest-environment jsdom
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'
import useSecaoAtual from '.'

function noEndereco(endereco: string) {
  return function Envolver({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={[endereco]}>{children}</MemoryRouter>
  }
}

// Uma parte da pagina com o topo na altura dada, em px a partir do topo da janela.
function parte(id: string, topo: number) {
  const elemento = document.createElement('section')
  elemento.id = id
  elemento.getBoundingClientRect = () => ({ top: topo }) as DOMRect
  document.body.append(elemento)
}

// O jsdom nao calcula a altura da pagina (0): sem esta, a rolagem pareceria sempre no fim.
beforeEach(() => {
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 5000, configurable: true })
})

afterEach(() => {
  document.body.innerHTML = ''
})

const IDS = ['inicio-posts', 'inicio-shower-thought']

describe('useSecaoAtual', () => {
  it('no primeiro desenho, nenhuma parte, igual ao HTML do build, mesmo com a ancora no endereco', () => {
    const { result } = renderHook(() => useSecaoAtual(IDS), { wrapper: noEndereco('/#inicio-shower-thought') })

    expect(result.current).toBeNull()
  })

  it('depois de medir, vale a ultima parte cujo topo passou de 40% da janela', async () => {
    parte('inicio-posts', 100)
    parte('inicio-shower-thought', window.innerHeight)
    const { result } = renderHook(() => useSecaoAtual(IDS), { wrapper: noEndereco('/') })

    await waitFor(() => expect(result.current).toBe('inicio-posts'))
  })

  it('indo por um link ate uma parte, ela vale mesmo antes de a rolagem chegar', async () => {
    parte('inicio-posts', 100)
    parte('inicio-shower-thought', window.innerHeight)
    const { result } = renderHook(() => useSecaoAtual(IDS), { wrapper: noEndereco('/#inicio-shower-thought') })

    await waitFor(() => expect(result.current).toBe('inicio-shower-thought'))
  })

  it('antes da primeira parte, nenhuma', async () => {
    parte('inicio-posts', window.innerHeight)
    const { result } = renderHook(() => useSecaoAtual(IDS), { wrapper: noEndereco('/') })

    await new Promise((pronto) => setTimeout(pronto, 50))
    expect(result.current).toBeNull()
  })
})
