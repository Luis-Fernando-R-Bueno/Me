// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { REGISTROS } from '../../componentes/registros/registrosDados'
import { secaoDoId } from '../../componentes/registros/secoesDados'
import { rotaDoRegistro } from '../../rotas'
import Registro from '.'

function abrir(endereco: string) {
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <Routes>
        <Route path="/posts/:slug" element={<Registro secao="posts" />} />
        <Route path="/shower-thought/:slug" element={<Registro secao="shower-thought" />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Registro', () => {
  it.runIf(REGISTROS.length > 0)('mostra a flecha de volta, o titulo, o resumo, o texto e a navegacao', () => {
    const [registro] = REGISTROS
    const secao = secaoDoId(registro.secao)
    abrir(rotaDoRegistro(registro.secao, registro.slug))

    expect(screen.getByRole('link', { name: `← ${secao.titulo}` })).toHaveAttribute('href', secao.rota)
    expect(screen.getByRole('heading', { level: 1, name: registro.titulo })).toBeInTheDocument()
    expect(screen.getByRole('article')).toHaveTextContent(registro.resumo)
    expect(screen.getByRole('navigation', { name: 'Anterior e próximo' })).toBeInTheDocument()
  })

  it('um endereco sem arquivo abre a pagina nao encontrada', () => {
    abrir('/posts/nao-existe')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
  })
})
