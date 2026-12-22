// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SobreMim from '.'

describe('SobreMim', () => {
  it('mostra o titulo About me e a apresentacao so em portugues, sem a barra de progresso', () => {
    render(
      <MemoryRouter initialEntries={['/about-me']}>
        <SobreMim />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'About me' })).toBeInTheDocument()
    expect(screen.getByText('Olá! Eu sou Luis Fernando Rodrigues Bueno.')).toBeInTheDocument()
    expect(screen.queryByText("Hi! I'm Luis Fernando Rodrigues Bueno.")).toBeNull()
    expect(document.querySelector('[lang="en"]')).toBeNull()
    expect(document.querySelector('.barra-de-progresso')).toBeNull()
  })
})
