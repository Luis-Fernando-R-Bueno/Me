// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Cabecalho from '.'

function abrir(endereco: string) {
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <Cabecalho />
    </MemoryRouter>,
  )
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))

describe('Cabecalho', () => {
  it('leva o nome ao inicio e mostra Posts, Shower thought e About me', () => {
    abrir('/')

    expect(screen.getByRole('link', { name: 'Luis Fernando' })).toHaveAttribute('href', ROTA_INICIO)
    expect(menu().getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Posts',
      'Shower thought',
      'About me',
    ])
    expect(menu().queryByRole('link', { current: 'page' })).toBeNull()
  })

  it('mostra o Instagram e o GitHub, nessa ordem, em outra guia', () => {
    abrir('/')

    const instagram = screen.getByRole('link', { name: 'Instagram' })
    const github = screen.getByRole('link', { name: 'GitHub' })
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/luisnanddo')
    expect(github).toHaveAttribute('href', 'https://github.com/luis-fernando-r-bueno')
    expect(instagram.compareDocumentPosition(github) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect([instagram, github].every((link) => link.getAttribute('target') === '_blank')).toBe(true)
  })

  it('poe o botao do modo escuro ao lado do GitHub', () => {
    abrir('/')

    const github = screen.getByRole('link', { name: 'GitHub' })
    const botao = screen.getByRole('button', { name: 'Modo escuro' })
    expect(github.compareDocumentPosition(botao) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(github.parentElement).toBe(botao.parentElement)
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
