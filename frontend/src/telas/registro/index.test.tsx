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
  it.runIf(REGISTROS.length > 0)('mostra a flecha de volta, o titulo, o resumo e o texto', () => {
    const [registro] = REGISTROS
    const secao = secaoDoId(registro.secao)
    abrir(rotaDoRegistro(registro.secao, registro.slug))

    expect(screen.getByRole('link', { name: secao.titulo })).toHaveAttribute('href', secao.rota)
    const titulo = screen.getByRole('heading', { level: 1, name: registro.titulo })
    // O titulo de um registro fica parado: e texto comum, sem as letras que rolam (tituloAnimado).
    expect(titulo).toHaveTextContent(registro.titulo)
    expect(titulo.querySelector('.titulo-animado')).toBeNull()
    expect(screen.getByRole('article')).toHaveTextContent(registro.resumo)
    expect(document.querySelector('.barra-de-progresso')).not.toBeNull()
  })

  it('um endereco sem arquivo abre a pagina nao encontrada', () => {
    abrir('/posts/nao-existe')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
  })
})
