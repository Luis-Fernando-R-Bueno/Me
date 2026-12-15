import './styles.css'

// O id do <main>, para onde o link leva.
export const ID_CONTEUDO_PRINCIPAL = 'conteudo'

// O primeiro link da pagina, escondido ate receber o foco pelo teclado: pula o topo e o menu.
function PularConteudo() {
  return (
    <a className="pular-conteudo" href={`#${ID_CONTEUDO_PRINCIPAL}`}>
      Pular para o conteúdo
    </a>
  )
}

export default PularConteudo
