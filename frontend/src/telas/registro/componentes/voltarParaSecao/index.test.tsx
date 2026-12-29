// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { secaoDoId } from '../../../../dados/secoesDados'
import VoltarParaSecao from '.'

describe('VoltarParaSecao', () => {
  it('leva a lista da secao, com o nome dela', () => {
    render(
      <MemoryRouter>
        <VoltarParaSecao secao={secaoDoId('shower-thought')} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Shower thought' })).toHaveAttribute('href', '/shower-thought')
  })
})
