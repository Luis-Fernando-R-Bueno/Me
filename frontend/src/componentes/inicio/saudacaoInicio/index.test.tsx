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
    expect(container.querySelector('.saudacao-inicio__topo')).toBeNull()
    expect(container.querySelector('.saudacao-inicio__dado')).not.toHaveClass('saudacao-inicio__dado--virado')
  })

  it('com a virada, o dado rola: "Ola! Eu sou" fica na face da frente, escondida, e "Nem tudo volta a ser como antes" na de cima', () => {
    const { container } = render(
      <h1>
        <SaudacaoInicio virada />
      </h1>,
    )

    expect(screen.getByRole('heading', { name: 'Nem tudo volta a ser como antes Luis Fernando' })).toBeInTheDocument()
    expect(container.querySelector('.saudacao-inicio__dado')).toHaveClass('saudacao-inicio__dado--virado')
    expect(container.querySelector('.saudacao-inicio__frente')).toHaveTextContent('Olá! Eu sou')
    expect(container.querySelector('.saudacao-inicio__frente')).toHaveAttribute('aria-hidden', 'true')
    const topo = container.querySelector('.saudacao-inicio__topo')
    expect(topo).toHaveTextContent('Nem tudo volta a ser como antes')
    const cor = (trecho: string) =>
      [...(topo?.querySelectorAll('[class*="saudacao-inicio__cor--"]') ?? [])]
        .find((elemento) => elemento.textContent?.trim() === trecho)
        ?.className.match(/saudacao-inicio__cor--([\w-]+)/)?.[1]
    expect(cor('Nem tudo')).toBe('destaque')
    expect(cor('volta a ser')).toBe('shower-thought')
    expect(cor('como antes')).toBe('posts')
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
