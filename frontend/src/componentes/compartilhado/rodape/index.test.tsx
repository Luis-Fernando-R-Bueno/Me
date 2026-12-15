// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import Rodape from '.'

describe('Rodape', () => {
  it('mostra o ano atual, o autor e so o link do GitHub', () => {
    render(<Rodape />)

    expect(screen.getByText(`© ${new Date().getFullYear()} Luis Fernando Rodrigues Bueno`)).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/luis-fernando-r-bueno')
  })
})
