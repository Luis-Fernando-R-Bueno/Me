// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Rodape from '.'

describe('Rodape', () => {
  it('mostra o ano com o autor, as paginas do menu e, abaixo do nome grande, os perfis, que abrem em outra guia', () => {
    const { container } = render(
      <MemoryRouter>
        <Rodape />
      </MemoryRouter>,
    )

    expect(screen.getByText(`© ${new Date().getFullYear()} Luis Fernando Rodrigues Bueno`)).toBeInTheDocument()
    const paginas = within(screen.getByRole('navigation', { name: 'Explore o blog' })).getAllByRole('link')
    expect(paginas.map((link) => link.textContent)).toEqual(['About', 'Shower thought', 'Posts'])
    const instagram = screen.getByRole('link', { name: 'Instagram: luisnanddo' })
    const github = screen.getByRole('link', { name: 'GitHub: Luis-Fernando-R-Bueno' })
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/luisnanddo')
    expect(github).toHaveAttribute('target', '_blank')
    // Na tela, a logo e o nome de usuario de cada rede.
    expect(instagram).toHaveTextContent(/^luisnanddo$/)
    expect(github).toHaveTextContent(/^Luis-Fernando-R-Bueno$/)
    expect(instagram.querySelector('svg')).not.toBeNull()
    // O nome grande, letra a letra, so visual, com os perfis logo abaixo dele.
    const nome = container.querySelector('.rodape__marca')
    expect(nome).toHaveAttribute('aria-hidden', 'true')
    expect(nome?.textContent).toBe('Luis\u00a0Fernando')
    expect(nome?.querySelectorAll('.rodape__letra')).toHaveLength(13)
    expect(nome?.nextElementSibling).toContainElement(instagram)
    // A textura de pontos, atras de tudo, so visual.
    expect(container.querySelector('canvas.textura-pontos')).toHaveAttribute('aria-hidden', 'true')
  })
})
