import { idDoTitulo, titulosDoTexto } from '.'

describe('titulosDoTexto', () => {
  it('pega os # e ## sem marcacao, fora dos blocos de codigo', () => {
    const texto = ['# Começo', 'Texto.', '## O que **aprendi** com o `vite`', '### Detalhe', '```md', '## Dentro do código', '```', '## [Link](https://a.com) final'].join('\n')

    expect(titulosDoTexto(texto)).toEqual([
      { id: 'parte-comeco', titulo: 'Começo' },
      { id: 'parte-o-que-aprendi-com-o-vite', titulo: 'O que aprendi com o vite' },
      { id: 'parte-link-final', titulo: 'Link final' },
    ])
  })

  it('faz o id sem acento, em minusculas e com hifens', () => {
    expect(idDoTitulo('A aposta: competição entre organizadores')).toBe('parte-a-aposta-competicao-entre-organizadores')
  })
})
