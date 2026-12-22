// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { CHAVE_DO_TEMA, CLASSE_TEMA_ESCURO } from '../temaDoSite'
import BotaoTema from '.'

afterEach(() => {
  document.documentElement.classList.remove(CLASSE_TEMA_ESCURO)
})

describe('BotaoTema', () => {
  it('liga e desliga o modo escuro, e guarda a escolha', () => {
    render(<BotaoTema />)
    const botao = screen.getByRole('button', { name: 'Modo escuro' })
    expect(botao).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(botao)
    expect(botao).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement).toHaveClass(CLASSE_TEMA_ESCURO)
    expect(localStorage.getItem(CHAVE_DO_TEMA)).toBe('escuro')

    fireEvent.click(botao)
    expect(botao).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement).not.toHaveClass(CLASSE_TEMA_ESCURO)
    expect(localStorage.getItem(CHAVE_DO_TEMA)).toBe('claro')
  })

  it('abre ligado quando a pagina ja esta no tema escuro', () => {
    document.documentElement.classList.add(CLASSE_TEMA_ESCURO)
    render(<BotaoTema />)

    expect(screen.getByRole('button', { name: 'Modo escuro' })).toHaveAttribute('aria-pressed', 'true')
  })
})
