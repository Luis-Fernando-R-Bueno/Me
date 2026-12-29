// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import CampoBusca from '.'

function Campo() {
  const [valor, setValor] = useState('')
  return <CampoBusca id="busca" rotulo="Buscar" placeholder="Busque" valor={valor} aoAlterar={setValor} />
}

describe('CampoBusca', () => {
  it('mostra o x so com texto, e ele apaga a busca e devolve o foco', async () => {
    const usuario = userEvent.setup()
    render(<Campo />)
    const campo = screen.getByRole('searchbox', { name: 'Buscar' })

    expect(screen.queryByRole('button', { name: 'Limpar busca' })).toBeNull()
    await usuario.type(campo, 'site')
    await usuario.click(screen.getByRole('button', { name: 'Limpar busca' }))

    expect(campo).toHaveValue('')
    expect(campo).toHaveFocus()
  })
})
