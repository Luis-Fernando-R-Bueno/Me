import { PARAGRAFOS_SOBRE_MIM } from '../../../../dados/sobreMimDados'
import './styles.css'

// O texto da pagina About me, com a saudacao em destaque.
function TextoSobreMim() {
  return (
    <div className="conteudo conteudo--coluna texto-sobre-mim">
      {PARAGRAFOS_SOBRE_MIM.map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}
    </div>
  )
}

export default TextoSobreMim
