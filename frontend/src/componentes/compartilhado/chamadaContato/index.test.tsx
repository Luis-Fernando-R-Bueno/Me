// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import ChamadaContato from '.'

describe('ChamadaContato', () => {
  it('convida para conversar, com o Instagram e o GitHub em outra guia', () => {
    render(<ChamadaContato />)

    expect(screen.getByRole('heading', { level: 2, name: 'Vamos conversar?' })).toBeInTheDocument()
    expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('target')])).toEqual([
      ['Instagram', '_blank'],
      ['GitHub', '_blank'],
    ])
  })
})
