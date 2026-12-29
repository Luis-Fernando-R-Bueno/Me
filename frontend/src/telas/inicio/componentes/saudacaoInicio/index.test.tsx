// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import SaudacaoInicio from '.'

describe('SaudacaoInicio', () => {
  it('diz ola e o nome, com o O do fim como a bola de demolicao', () => {
    const { container } = render(
      <h1>
        <SaudacaoInicio />
      </h1>,
    )

    expect(screen.getByRole('heading', { name: 'Olá! Eu sou Luis Fernando' })).toBeInTheDocument()
    expect(container.querySelectorAll('[data-demolicao-bola]')).toHaveLength(1)
  })

  it('pinta LUIS de vermelho e o ANDO de FERNANDO de verde, com a bola', () => {
    const { container } = render(
      <h1>
        <SaudacaoInicio />
      </h1>,
    )

    const coloridas = (cor: string) =>
      [...container.querySelectorAll(`.saudacao-inicio__cor--${cor}`)].map((letra) => letra.textContent || 'O').join('')
    expect(coloridas('destaque')).toBe('Luis')
    expect(coloridas('posts')).toBe('andO')
    expect(container.querySelector('.saudacao-inicio__bola')).toHaveClass('saudacao-inicio__cor--posts')
  })
})
