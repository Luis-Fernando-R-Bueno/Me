// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Rascunho from '.'
import { ultimosIntercalados } from '../../componentes/registros/registrosDados'
import { rotaDoRegistro } from '../../rotas'

describe('Rascunho', () => {
  it('mostra a abertura, a frase gigante com o botao para About me e o carrossel dos ultimos registros', () => {
    const { container } = render(
      <MemoryRouter>
        <Rascunho />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Olá! Eu sou Luis Fernando$/)

    // A frase gigante, com o adesivo so visual, e o botao para About me (a seta e so visual).
    const frase = screen.getByRole('heading', { level: 2, name: /^Eu sou mais/ })
    expect(frase.textContent?.replace(/\s+/g, ' ')).toBe('Eu sou mais que um nome no topo da página')
    expect(frase.querySelectorAll('[aria-hidden="true"]')).toHaveLength(1)
    expect(screen.getByText('Escrevo código, penso demais no banho e anoto tudo aqui.')).toBeInTheDocument()
    const about = screen.getByRole('link', { name: 'About' })
    expect(about).toHaveAttribute('href', '/about-me')
    expect(about.querySelector('.frase-gigante__seta')).toHaveAttribute('aria-hidden', 'true')

    // Os cartoes, na ordem intercalada, sem nada depois deles.
    const carrossel = screen.getByRole('region', { name: 'Últimos posts e shower thoughts' })
    const links = within(carrossel).getAllByRole('link')
    const esperados = ultimosIntercalados().map(({ secao, slug }) => rotaDoRegistro(secao, slug))
    expect(links.map((link) => link.getAttribute('href'))).toEqual(esperados)
    expect(container.querySelectorAll('.carrossel-registros__capa[aria-hidden="true"]')).toHaveLength(esperados.length)
  })
})
