// @vitest-environment jsdom
import { fireEvent, render } from '@testing-library/react'
import TituloAnimado from '.'

function letras(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>('.titulo-animado__letra')]
}

describe('TituloAnimado', () => {
  it('da o titulo inteiro ao leitor de tela e deixa as letras so para os olhos', () => {
    const { container } = render(<TituloAnimado texto="Shower thought" />)

    expect(container.querySelector('.visualmente-oculto')?.textContent).toBe('Shower thought')
    expect(container.querySelector('[aria-hidden="true"]')?.textContent).toBe('Shower thought')
    expect(container.querySelectorAll('.titulo-animado__palavra')).toHaveLength(2)
    expect(letras(container).map((letra) => letra.dataset.letra).join('')).toBe('Showerthought')
  })

  it('as letras comecam pelo meio e vao para as pontas, com o mesmo atraso dos dois lados', () => {
    const { container } = render(<TituloAnimado texto="Posts" />)
    const atrasos = letras(container).map((letra) => letra.style.getPropertyValue('--titulo-atraso'))

    expect(atrasos).toEqual(['70ms', '35ms', '0ms', '35ms', '70ms'])
  })

  it('a palavra fica recortada pelo tempo da ultima letra dela, e a volta so recorta depois do primeiro hover', () => {
    const { container } = render(<TituloAnimado texto="Posts" />)
    const titulo = container.querySelector<HTMLElement>('.titulo-animado')!

    expect(container.querySelector<HTMLElement>('.titulo-animado__palavra')?.style.getPropertyValue('--titulo-duracao')).toBe('420ms')
    expect(titulo).not.toHaveClass('titulo-animado--tocado')
    fireEvent.mouseEnter(titulo)
    expect(titulo).toHaveClass('titulo-animado--tocado')
  })

  it('num titulo longo, a ultima letra nao espera mais que meio segundo', () => {
    const { container } = render(<TituloAnimado texto={'Uma lista para quem faz software de saúde no Brasil'} />)
    const atrasos = letras(container).map((letra) => parseInt(letra.style.getPropertyValue('--titulo-atraso'), 10))

    expect(Math.max(...atrasos)).toBeLessThanOrEqual(500)
    expect(atrasos[0]).toBe(atrasos.at(-1))
  })
})
