import { Fragment } from 'react'
import { VERSOES_SOBRE_MIM } from '../sobreMimDados'
import './styles.css'

// O texto da pagina About me: a mesma apresentacao em cada idioma, separadas por uma linha. Cada
// versao leva o proprio lang, para o leitor de tela pronunciar certo.
function TextoSobreMim() {
  return (
    <>
      {VERSOES_SOBRE_MIM.map(({ idioma, paragrafos }, posicao) => (
        <Fragment key={idioma}>
          {posicao > 0 && <hr />}
          <div className="texto-sobre-mim" lang={idioma}>
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </Fragment>
      ))}
    </>
  )
}

export default TextoSobreMim
