// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Inicio from '.'
import { FATIAS_POR_CARTAO, MAXIMO_DE_CARTOES } from '../../componentes/inicio/useEspiral'
import { ultimosIntercalados } from '../../componentes/registros/registrosDados'
import { rotaDoRegistro } from '../../rotas'

describe('Inicio', () => {
  it('mostra a abertura, a frase gigante com o botao para About me e a espiral dos ultimos registros', () => {
    const { container } = render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    )

    // O nome inteiro para o leitor de tela; na tela, LUIS diminui e FERNANDO cresce, letra a letra.
    expect(screen.getByRole('heading', { level: 1, name: 'Olá! Eu sou Luis Fernando' })).toBeInTheDocument()
    // Cada letra e uma peca que cai, e o O do fim e a bola de demolicao; o botao de reconstruir so
    // aparece depois de o nome cair.
    const letras = container.querySelectorAll('[data-demolicao-letra]')
    expect([...letras].map((letra) => letra.textContent).join('')).toBe('LuisFernand')
    expect(letras[0].closest('[aria-hidden="true"]')).not.toBeNull()
    expect(container.querySelectorAll('[data-demolicao-bola]')).toHaveLength(1)
    expect(screen.getByRole('region', { name: 'Abertura' })).toContainElement(letras[0] as HTMLElement)
    expect(screen.queryByRole('button', { name: 'Reconstruir' })).toBeNull()
    expect(screen.queryByRole('searchbox')).toBeNull()

    // A frase gigante, com o adesivo so visual, e o botao para About me (a seta e so visual).
    const frase = screen.getByRole('heading', { level: 2, name: /^Eu sou mais/ })
    expect(frase.textContent?.replace(/\s+/g, ' ')).toBe('Eu sou mais que um nome no topo da página')
    expect(frase.querySelectorAll('[aria-hidden="true"]')).toHaveLength(1)
    expect(screen.getByText('Escrevo código, penso demais no banho e anoto tudo aqui.')).toBeInTheDocument()
    const about = screen.getByRole('link', { name: 'About' })
    expect(about).toHaveAttribute('href', '/about-me')
    expect(about.querySelector('.link-pilula__seta')).toHaveAttribute('aria-hidden', 'true')

    // Os cartoes da espiral: os registros na ordem intercalada, cada um uma vez para o leitor de tela e
    // o Tab, e repetidos do comeco ate encher a mola, escondidos deles.
    const espiral = screen.getByRole('region', { name: 'Últimos posts e shower thoughts' })
    const links = within(within(espiral).getByRole('list')).getAllByRole('link')
    const registros = ultimosIntercalados()
    const esperados = registros.slice(0, 10).map(({ secao, slug }) => rotaDoRegistro(secao, slug))
    expect(links.map((link) => link.getAttribute('href'))).toEqual(esperados)
    // Na tela, a capa e, embaixo, o titulo e a data; a etiqueta fica so no nome do link, para o leitor
    // de tela.
    links.forEach((link, posicao) => {
      expect(link).toHaveAccessibleName(new RegExp(`^${registros[posicao].titulo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}, `))
      expect(link.querySelector('.visualmente-oculto')).not.toBeNull()
      expect(link.querySelector('.espiral-registros__titulo')).toHaveTextContent(registros[posicao].titulo)
      expect(link.querySelector('time')).toHaveAttribute('dateTime', registros[posicao].data)
      // A copia curva da legenda, em faixas, so para a tela.
      const curva = link.querySelector('.espiral-registros__legenda-curva')
      expect(curva).toHaveAttribute('aria-hidden', 'true')
      expect(curva?.querySelectorAll('.espiral-registros__legenda-fatia')).toHaveLength(FATIAS_POR_CARTAO)
      // As duas camadas do cartao, em faixas, so para a tela: o verso (na capa) e a frente.
      expect(link.querySelector('.espiral-registros__capa')).toHaveAttribute('aria-hidden', 'true')
      expect(link.querySelectorAll('.espiral-registros__capa .espiral-registros__fatia')).toHaveLength(FATIAS_POR_CARTAO)
      const frente = link.querySelector('.espiral-registros__frente')
      expect(frente).toHaveAttribute('aria-hidden', 'true')
      expect(frente?.querySelectorAll('.espiral-registros__frente-fatia')).toHaveLength(FATIAS_POR_CARTAO)
    })
    expect(container.querySelectorAll('.espiral-registros__item')).toHaveLength(registros.length > 0 ? MAXIMO_DE_CARTOES : 0)
    for (const repetido of container.querySelectorAll('.espiral-registros__item[aria-hidden="true"]')) {
      expect(repetido.querySelector('a')).toHaveAttribute('tabindex', '-1')
      expect(repetido.querySelector('.visualmente-oculto')).toBeNull()
    }

    // No fim da mola, o botao para os shower thoughts (a seta e so visual).
    const fim = within(espiral).getByRole('link', { name: 'Shower thought' })
    expect(fim).toHaveAttribute('href', '/shower-thought')
    expect(fim).toHaveClass('link-pilula')
    expect(fim.querySelector('.link-pilula__seta')).toHaveAttribute('aria-hidden', 'true')
  })
})
