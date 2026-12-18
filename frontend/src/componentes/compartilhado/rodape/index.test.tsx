// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import Rodape from '.'

describe('Rodape', () => {
  it('mostra o ano atual e o autor, sem links', () => {
    render(<Rodape />)

    expect(screen.getByText(`© ${new Date().getFullYear()} Luis Fernando Rodrigues Bueno`)).toBeInTheDocument()
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  })
})
