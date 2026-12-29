import { plural } from '.'

describe('plural', () => {
  it('usa o singular so para 1', () => {
    expect(plural(1, 'post', 'posts')).toBe('1 post')
    expect(plural(0, 'post', 'posts')).toBe('0 posts')
    expect(plural(4, 'ideia', 'ideias')).toBe('4 ideias')
  })
})
