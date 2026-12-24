// Tela inicial (/), no conceito do vap (wearevap.com), sem objetos 3D. So composicao, de cima para
// baixo: a abertura ("Ola! Eu sou Luis Fernando", com o "!" e o "i" dividindo o mesmo ponto), a frase
// gigante que corre na horizontal e a espiral dos ultimos registros, que faz a ponte entre a frase e o
// rodape. O rodape, o mesmo das outras paginas, vem do layoutPrincipal, que aqui deixa as partes de
// ponta a ponta, o menu acompanhando o fundo e a rolagem suave.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import EspiralRegistros from '../../componentes/inicio/espiralRegistros'
import FraseGigante from '../../componentes/inicio/fraseGigante'
import SaudacaoInicio from '../../componentes/inicio/saudacaoInicio'
import './styles.css'

function Inicio() {
  useDadosPagina()

  return (
    <div className="inicio">
      <div className="inicio__cartas">
        <section className="inicio__abertura" aria-label="Abertura">
          <CabecalhoPagina titulo={<SaudacaoInicio />} />
        </section>
        <FraseGigante />
      </div>
      <EspiralRegistros />
    </div>
  )
}

export default Inicio
