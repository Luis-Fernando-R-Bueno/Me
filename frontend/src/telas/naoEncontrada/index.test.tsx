// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_INICIO } from '../../rotas'
import NaoEncontrada from '.'

describe('NaoEncontrada', () => {
  it('avisa e leva ao início', () => {
    render(
      <MemoryRouter>
        <NaoEncontrada />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
    expect(screen.getByText('O endereço pode ter mudado ou não existir mais.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '← Voltar para o início' })).toHaveAttribute('href', ROTA_INICIO)
  })
})
