import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import LinkExterno from '../linkExterno'
import LogoRede from '../logoRede'
import { ITENS_DO_MENU } from '../marcacaoMenu'
import { REDES_DO_AUTOR } from '../redesDados'
import { AUTOR_DO_SITE, NOME_CURTO } from '../site'
import TexturaPontos from '../texturaPontos'
import './styles.css'

// As letras do nome grande, uma a uma (o espaco fixo, para nao sumir dentro da letra).
const LETRAS = [...NOME_CURTO].map((letra) => (letra === ' ' ? '\u00a0' : letra))
const MEIO = (LETRAS.length - 1) / 2

// Onde cada letra comeca, no leque que se fecha enquanto o rodape entra na tela (styles.css): quanto
// mais longe do meio, mais girada para fora, mais baixa e um pouco mais para o lado.
function lequeDaLetra(indice: number): CSSProperties {
  const posicao = MEIO === 0 ? 0 : (indice - MEIO) / MEIO
  const distancia = Math.abs(posicao)
  return {
    '--rodape-lado': `${(Math.sign(posicao) * 0.031 * distancia ** 1.5).toFixed(4)}em`,
    '--rodape-desce': `${(0.505 * distancia ** 0.8).toFixed(4)}em`,
    '--rodape-achata': (0.933 + 0.04 * distancia).toFixed(4),
    '--rodape-giro': `${(25.875 * posicao).toFixed(3)}deg`,
  } as CSSProperties
}

// O fim de todas as paginas: uma linha com o ano e o autor, a esquerda, e as paginas do menu (Explore o
// blog) e os perfis do autor (a logo e o nome da rede), a direita; embaixo, o nome grande, de ponta a ponta, cortado na borda.
// Atras de tudo, a textura de pontos em onda (texturaPontos).
function Rodape() {
  return (
    <footer className="rodape">
      <TexturaPontos />

      <div className="conteudo">
        <div className="rodape__barra">
          <p>
            © {new Date().getFullYear()} {AUTOR_DO_SITE}
          </p>

          <div className="rodape__direita">
            <nav aria-label="Explore o blog">
              <ul className="rodape__links">
                {ITENS_DO_MENU.map(({ nome, rota }) => (
                  <li key={rota}>
                    <Link to={rota}>{nome}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="rodape__links rodape__redes">
              {REDES_DO_AUTOR.map((rede) => (
                <li key={rede.nome}>
                  <LinkExterno href={rede.endereco} aria-label={`${rede.nome}: ${rede.usuario}`}>
                    <LogoRede rede={rede} tamanho={16} />
                    {rede.nome}
                  </LinkExterno>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="rodape__marca" aria-hidden="true">
        <span className="rodape__nome">
          {LETRAS.map((letra, indice) => (
            <span key={indice} className="rodape__letra" style={lequeDaLetra(indice)}>
              {letra}
            </span>
          ))}
        </span>
      </div>
    </footer>
  )
}

export default Rodape
