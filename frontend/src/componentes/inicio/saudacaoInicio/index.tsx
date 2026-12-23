import './styles.css'

// A abertura da pagina inicial, o titulo (h1) do cabecalhoPagina: "Ola! Eu sou" numa linha e "Luis
// Fernando" na de baixo, maior, com o "!" e o "i" dividindo o mesmo ponto, que muda de forma (ver
// styles.css). Serve a pagina inicial e o rascunho da nova.
function SaudacaoInicio() {
  return (
    <>
      <span className="saudacao-inicio__linha saudacao-inicio__saudacao">
        Olá<span className="saudacao-inicio__exclamacao">!</span> Eu sou
      </span>{' '}
      <span className="saudacao-inicio__linha saudacao-inicio__nome">
        Lu<span className="saudacao-inicio__i">i</span>s Fernando
      </span>
    </>
  )
}

export default SaudacaoInicio
