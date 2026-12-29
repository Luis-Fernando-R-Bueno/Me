// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ENDERECO_DO_SITE } from '../../dados/enderecoDoSite'
import { DESCRICAO_DO_SITE } from '../../dados/site'
import useDadosPagina from '.'

function Pagina({ descricao }: { descricao?: string }) {
  useDadosPagina(descricao)
  return null
}

function abrir(endereco: string, descricao?: string) {
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <Pagina descricao={descricao} />
    </MemoryRouter>,
  )
}

const descricao = () => document.querySelector('meta[name="description"]')?.getAttribute('content')
const canonico = () => document.querySelector('link[rel="canonical"]')?.getAttribute('href')

describe('useDadosPagina', () => {
  it('troca a descricao e o link canonico, sem mexer no titulo da aba', () => {
    document.title = 'Luis Fernando Rodrigues Bueno'
    abrir('/posts/primeira-trilha', 'Um dia na serra.')

    expect(descricao()).toBe('Um dia na serra.')
    expect(canonico()).toBe(`${ENDERECO_DO_SITE}/posts/primeira-trilha`)
    expect(document.title).toBe('Luis Fernando Rodrigues Bueno')
  })

  it('sem descricao, usa a do site', () => {
    abrir('/')

    expect(descricao()).toBe(DESCRICAO_DO_SITE)
    expect(canonico()).toBe(`${ENDERECO_DO_SITE}/`)
  })
})
