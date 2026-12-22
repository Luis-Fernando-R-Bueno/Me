// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import TextoRegistro from '.'

describe('TextoRegistro', () => {
  it('mostra o Markdown, com tabela, e o # como h2', () => {
    render(<TextoRegistro texto={'# Parte\n\nUm **texto**.\n\n| A | B |\n|---|---|\n| 1 | 2 |'} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Parte' })).toHaveAttribute('id', 'parte-parte')
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByText('texto').tagName).toBe('STRONG')
    expect(screen.getByRole('table')).toBeInTheDocument()
  })

  it('da a cada subtitulo o id do sumario', () => {
    render(<TextoRegistro texto={'## O que **aprendi**'} />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('id', 'parte-o-que-aprendi')
  })

  it('abre em outra guia so os links para fora do site', () => {
    render(<TextoRegistro texto={'[Fora](https://exemplo.com) e [dentro](/posts)'} />)

    expect(screen.getByRole('link', { name: 'Fora' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: 'Fora' })).toHaveAttribute('rel', 'noopener')
    expect(screen.getByRole('link', { name: 'dentro' })).not.toHaveAttribute('target')
  })

  it('colore o codigo com linguagem', () => {
    const { container } = render(<TextoRegistro texto={'```js\nconst a = 1\n```'} />)

    expect(container.querySelector('pre code.hljs .hljs-keyword')).toHaveTextContent('const')
  })

  it('mostra o HTML do texto como texto, sem virar codigo', () => {
    const { container } = render(<TextoRegistro texto={'Antes <script>alert(1)</script> depois'} />)

    expect(container.querySelector('script')).toBeNull()
  })
})
