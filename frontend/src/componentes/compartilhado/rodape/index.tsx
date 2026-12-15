import { AUTOR_DO_SITE, GITHUB_DO_AUTOR } from '../site'
import './styles.css'

// O fim de todas as paginas: o ano atual com o autor e o link do GitHub.
function Rodape() {
  return (
    <footer className="rodape">
      <p>
        © {new Date().getFullYear()} {AUTOR_DO_SITE}
      </p>
      <ul>
        <li>
          <a href={GITHUB_DO_AUTOR}>GitHub</a>
        </li>
      </ul>
    </footer>
  )
}

export default Rodape
