// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SobreMim from '.'

describe('SobreMim', () => {
  it('mostra o titulo About me e a apresentacao em ingles e depois em portugues, sem a barra de progresso', () => {
    render(
      <MemoryRouter initialEntries={['/about-me']}>
        <SobreMim />
      </MemoryRouter>,
    )

    const ingles = screen.getByText("Hi! I'm Luis Fernando Rodrigues Bueno.")
    const portugues = screen.getByText('Olá! Eu sou Luis Fernando Rodrigues Bueno.')

    expect(screen.getByRole('heading', { level: 1, name: 'About me' })).toBeInTheDocument()
    expect(ingles.closest('[lang="en"]')).not.toBeNull()
    expect(portugues.closest('[lang="pt-br"]')).not.toBeNull()
    expect(ingles.compareDocumentPosition(portugues) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(document.querySelector('.barra-de-progresso')).toBeNull()
  })
})
