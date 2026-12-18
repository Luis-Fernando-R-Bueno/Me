import { AUTOR_DO_SITE } from '../site'
import './styles.css'

// O fim de todas as paginas: o ano atual com o autor.
function Rodape() {
  return (
    <footer className="rodape">
      <p>
        © {new Date().getFullYear()} {AUTOR_DO_SITE}
      </p>
    </footer>
  )
}

export default Rodape
