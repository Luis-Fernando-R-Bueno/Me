// Tela inicial (/), no conceito do vap (wearevap.com), sem objetos 3D. So composicao, de cima para
// baixo: a abertura ("Ola! Eu sou LUIS FERNANDO", com o O do fim como bola de demolicao), a frase
// gigante que corre na horizontal e a espiral dos ultimos registros, que faz a ponte entre a frase e o
// rodape. O rodape, o mesmo das outras paginas, vem do layoutPrincipal, que aqui deixa as partes de
// ponta a ponta, o menu acompanhando o fundo e a rolagem suave.
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import AberturaInicio from '../../componentes/inicio/aberturaInicio'
import EspiralRegistros from '../../componentes/inicio/espiralRegistros'
import FraseGigante from '../../componentes/inicio/fraseGigante'

function Inicio() {
  useDadosPagina()

  return (
    <div className="inicio">
      <div className="inicio__cartas">
        <AberturaInicio />
        <FraseGigante />
      </div>
      <EspiralRegistros />
    </div>
  )
}

export default Inicio
