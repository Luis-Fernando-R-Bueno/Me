// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import RedesSociais from '.'

describe('RedesSociais', () => {
  it('mostra o Instagram e o GitHub, nessa ordem, com a logo e o nome de usuario, em outra guia', () => {
    const { container } = render(<RedesSociais />)
    const links = screen.getAllByRole('link')

    expect(links.map((link) => link.textContent)).toEqual(['luisnanddo', 'Luis-Fernando-R-Bueno'])
    expect(links.every((link) => link.getAttribute('target') === '_blank')).toBe(true)
    expect(container.querySelectorAll('a svg')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Instagram: luisnanddo' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/luisnanddo',
    )
    expect(screen.getByRole('link', { name: 'GitHub: Luis-Fernando-R-Bueno' })).toHaveAttribute(
      'href',
      'https://github.com/luis-fernando-r-bueno',
    )
  })
})
