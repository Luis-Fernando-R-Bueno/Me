import { progressoDaRolagem } from '.'

describe('progressoDaRolagem', () => {
  it('vai de 0 no topo a 1 no fim', () => {
    expect(progressoDaRolagem(0, 3000, 1000)).toBe(0)
    expect(progressoDaRolagem(1000, 3000, 1000)).toBe(0.5)
    expect(progressoDaRolagem(2000, 3000, 1000)).toBe(1)
  })

  it('nao passa dos limites (rolagem elastica do celular)', () => {
    expect(progressoDaRolagem(-50, 3000, 1000)).toBe(0)
    expect(progressoDaRolagem(2100, 3000, 1000)).toBe(1)
  })

  it('uma pagina que cabe na janela fica em 0', () => {
    expect(progressoDaRolagem(0, 800, 1000)).toBe(0)
  })
})
