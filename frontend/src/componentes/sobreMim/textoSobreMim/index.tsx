import { VERSOES_SOBRE_MIM } from '../sobreMimDados'
import './styles.css'

// O texto da pagina About me: a mesma apresentacao em cada idioma, lado a lado (no celular, uma
// embaixo da outra), cada uma com a etiqueta do idioma. Cada versao leva o proprio lang, para o leitor
// de tela pronunciar certo.
function TextoSobreMim() {
  return (
    <div className="conteudo texto-sobre-mim">
      {VERSOES_SOBRE_MIM.map(({ idioma, nomeDoIdioma, paragrafos }) => (
        <section key={idioma} className="texto-sobre-mim__versao" lang={idioma}>
          <span className="selo">{nomeDoIdioma}</span>
          {paragrafos.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </section>
      ))}
    </div>
  )
}

export default TextoSobreMim
