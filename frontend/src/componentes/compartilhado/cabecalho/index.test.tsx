// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Cabecalho from '.'

function abrir(endereco: string, acompanhaFundo = false) {
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <Cabecalho acompanhaFundo={acompanhaFundo} />
    </MemoryRouter>,
  )
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))

describe('Cabecalho', () => {
  it('mostra so o menu: About, Shower thought e Posts', () => {
    abrir('/')

    expect(menu().getAllByRole('link').map((link) => link.textContent)).toEqual([
      'About',
      'Shower thought',
      'Posts',
    ])
    expect(menu().queryByRole('link', { current: 'page' })).toBeNull()
  })

  it('nao tem o nome do site, os perfis do autor nem botao', () => {
    abrir('/')

    expect(screen.queryByRole('link', { name: 'Luis Fernando' })).toBeNull()
    expect(screen.queryByRole('link', { name: /Instagram|GitHub/ })).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getAllByRole('link')).toHaveLength(3)
  })

  it('acompanhando o fundo (na pagina inicial), continua so com o menu', () => {
    abrir('/', true)

    expect(screen.getAllByRole('link')).toHaveLength(3)
    expect(menu().getAllByRole('link')).toHaveLength(3)
  })

  it('marca a secao na lista e em cada registro dela', () => {
    abrir('/shower-thought')
    expect(menu().getByRole('link', { current: 'page' })).toHaveTextContent('Shower thought')
  })

  it('marca a secao tambem num registro', () => {
    abrir('/posts/primeira-trilha')
    expect(menu().getByRole('link', { current: 'page' })).toHaveTextContent('Posts')
  })
})
