import { Fragment } from 'react'
import '@fontsource/anton/400.css'
import '@fontsource/playfair-display/latin-900-italic.css'
import './styles.css'

// A saudacao de cima e a que entra no lugar dela depois de o nome ser derrubado e o botao Reconstruir
// ser apertado (inicio/aberturaInicio).
const SAUDACAO = 'Olá! Eu sou'

// As cores das letras, as mesmas dos botoes do menu: vermelho (o About), verde (o Posts) e branco (o
// Shower thought). Cada uma vira a classe saudacao-inicio__cor--<cor> (ver styles.css).
type Cor = 'destaque' | 'posts' | 'shower-thought'

// A virada, em trechos de cores diferentes, cada um numa linha (com um espaco entre eles, para o leitor
// de tela).
const VIRADA: readonly { texto: string; cor: Cor }[] = [
  { texto: 'Nem tudo', cor: 'destaque' },
  { texto: 'volta a ser', cor: 'shower-thought' },
  { texto: 'como antes', cor: 'posts' },
]

// As duas palavras do nome, cada letra no proprio tamanho (ver styles.css): LUIS diminui da primeira a
// ultima, e FERNANDO cresce, com o L e o O do fim do mesmo tamanho. As letras a partir de corDesde
// ganham a cor (a bola inclusive): LUIS toda em vermelho e o ANDO de FERNANDO em verde.
const PALAVRAS: readonly { texto: string; sentido: 'desce' | 'sobe'; cor: Cor; corDesde: number }[] = [
  { texto: 'Luis', sentido: 'desce', cor: 'destaque', corDesde: 0 },
  { texto: 'Fernando', sentido: 'sobe', cor: 'posts', corDesde: 4 },
]

// A abertura da pagina inicial, o titulo (h1) do cabecalhoPagina: "Ola! Eu sou" numa linha e "LUIS
// FERNANDO" na de baixo, maior, em caixa alta, na Anton (letras altas e estreitas, como retangulos em
// pe), com as letras de tamanhos diferentes e o mesmo vao entre todas. O O do fim e uma bola redonda,
// a bola de demolicao (inicio/useDemolicao), e cada outra letra e uma peca que ela derruba (os
// atributos data-demolicao-letra e data-demolicao-bola, o ATRIBUTO_LETRA e o ATRIBUTO_BOLA dela). O
// leitor de tela e os buscadores recebem o nome inteiro, escondido da tela, e as letras ficam
// escondidas deles. Com a virada, a linha da saudacao vira um dado: "Ola! Eu sou" e a face da frente,
// "Nem tudo volta a ser como antes" (em cores) a de cima, e o dado rola para a frente, a frase
// inteira de uma vez, ate a face de cima ficar de frente. A virada so acontece no navegador, depois
// de um clique; o HTML gerado no build traz so a saudacao.
function SaudacaoInicio({ virada = false }: { virada?: boolean }) {
  return (
    <>
      <span className="saudacao-inicio__linha saudacao-inicio__saudacao">
        <span className={`saudacao-inicio__dado${virada ? ' saudacao-inicio__dado--virado' : ''}`}>
          <span className="saudacao-inicio__frente" aria-hidden={virada || undefined}>
            {SAUDACAO}
          </span>
          {virada && (
            <span className="saudacao-inicio__topo">
              <span className="saudacao-inicio__virada">
                {VIRADA.map(({ texto, cor }, trecho) => (
                  <Fragment key={texto}>
                    {trecho > 0 && ' '}
                    <span className={`saudacao-inicio__cor--${cor}`}>{texto}</span>
                  </Fragment>
                ))}
              </span>
            </span>
          )}
        </span>
      </span>{' '}
      <span className="saudacao-inicio__linha saudacao-inicio__nome">
        <span className="visualmente-oculto">{PALAVRAS.map(({ texto }) => texto).join(' ')}</span>
        <span className="saudacao-inicio__letras" aria-hidden="true">
          {PALAVRAS.map(({ texto, sentido, cor, corDesde }, palavra) => (
            <span key={texto} className={`saudacao-inicio__palavra saudacao-inicio__palavra--${sentido}`}>
              {[...texto].map((letra, posicao) => {
                const classeDaCor = posicao >= corDesde ? `saudacao-inicio__cor--${cor}` : undefined
                return palavra === PALAVRAS.length - 1 && posicao === texto.length - 1 ? (
                  <span key={posicao} className={`saudacao-inicio__bola ${classeDaCor ?? ''}`.trim()} data-demolicao-bola="" />
                ) : (
                  <span key={posicao} className={classeDaCor} data-demolicao-letra="">
                    {letra}
                  </span>
                )
              })}
            </span>
          ))}
        </span>
      </span>
    </>
  )
}

export default SaudacaoInicio
