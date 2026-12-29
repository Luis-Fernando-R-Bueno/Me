import '@fontsource/anton/400.css'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_SOBRE_MIM } from '../../../../rotas'
import './styles.css'

// A segunda parte da pagina inicial, como o manifesto do vap (wearevap.com): a frase
// gigante, em caixa alta e quase da altura da tela, que corre na horizontal enquanto a pagina rola
// para baixo, com um losango (uma das formas do ponto da abertura) entre os trechos, como um adesivo;
// embaixo, o subtitulo e o botao para About me (que mostra uma seta depois do texto ao passar o mouse). No HTML, a frase fica escrita normalmente (a caixa alta
// vem do CSS) e o adesivo fica escondido do leitor de tela. O menu, sem fundo, passa a
// paleta clara em cima do bloco (data-menu-paleta).
function FraseGigante() {
  return (
    <section className="frase-gigante cor-lilas" aria-labelledby="frase-gigante-titulo" data-menu-paleta="clara">
      <div className="frase-gigante__palco">
        <h2 className="frase-gigante__texto" id="frase-gigante-titulo">
          Eu sou mais que um nome <span className="frase-gigante__adesivo" aria-hidden="true" /> no topo da página
        </h2>

        <div className="conteudo frase-gigante__rodape">
          <p className="frase-gigante__subtitulo">Escrevo código, penso demais no banho e anoto tudo aqui.</p>
          <Link className="link-pilula frase-gigante__link" to={ROTA_SOBRE_MIM}>
            About
            <span className="link-pilula__seta" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FraseGigante
