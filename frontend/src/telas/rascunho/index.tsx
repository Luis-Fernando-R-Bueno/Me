// Rascunho da nova pagina inicial (/rascunho), no conceito do vap (wearevap.com), sem objetos 3D: para
// testar antes de trocar a de verdade. Fora do menu e das buscas. So composicao, de cima para baixo: a
// abertura ("Ola! Eu sou Luis Fernando"), a frase gigante que corre na horizontal e a espiral dos
// ultimos registros, que faz a ponte entre a frase e o bloco preto. O rodape, o mesmo das outras
// paginas, vem do layoutPrincipal.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import EspiralRegistros from '../../componentes/inicio/espiralRegistros'
import FraseGigante from '../../componentes/inicio/fraseGigante'
import SaudacaoInicio from '../../componentes/inicio/saudacaoInicio'
import './styles.css'

function Rascunho() {
  useDadosPagina()

  return (
    <div className="rascunho">
      <div className="rascunho__cartas">
        <section className="rascunho__abertura" aria-label="Abertura">
          <CabecalhoPagina titulo={<SaudacaoInicio />} />
        </section>
        <FraseGigante />
      </div>
      <EspiralRegistros />
    </div>
  )
}

export default Rascunho
