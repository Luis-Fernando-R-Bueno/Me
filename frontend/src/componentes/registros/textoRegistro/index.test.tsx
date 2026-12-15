// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import TextoRegistro from '.'

describe('TextoRegistro', () => {
  it('mostra o Markdown, com tabela, e o # como h2', () => {
    render(<TextoRegistro texto={'# Parte\n\nUm **texto**.\n\n| A | B |\n|---|---|\n| 1 | 2 |'} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Parte' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByText('texto').tagName).toBe('STRONG')
    expect(screen.getByRole('table')).toBeInTheDocument()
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
