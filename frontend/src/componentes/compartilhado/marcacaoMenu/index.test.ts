import { ROTA_POSTS, ROTA_SHOWER_THOUGHT, ROTA_SOBRE_MIM } from '../../../rotas'
import { ITENS_DO_MENU, itemAtivo } from '.'

describe('ITENS_DO_MENU', () => {
  it('tem Posts, Shower thought e About me, nessa ordem', () => {
    expect(ITENS_DO_MENU).toEqual([
      { nome: 'Posts', rota: ROTA_POSTS },
      { nome: 'Shower thought', rota: ROTA_SHOWER_THOUGHT },
      { nome: 'About me', rota: ROTA_SOBRE_MIM },
    ])
  })
})

describe('itemAtivo', () => {
  it('marca a secao e os registros dela, e nada mais', () => {
    expect(itemAtivo(ROTA_POSTS, '/posts')).toBe(true)
    expect(itemAtivo(ROTA_POSTS, '/posts/primeira-trilha')).toBe(true)
    expect(itemAtivo(ROTA_POSTS, '/shower-thought')).toBe(false)
    expect(itemAtivo(ROTA_POSTS, '/')).toBe(false)
    expect(itemAtivo(ROTA_POSTS, '/postscript')).toBe(false)
  })
})
