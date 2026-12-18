import LinkExterno from '../../compartilhado/linkExterno'
import { REDES_DO_AUTOR } from '../redesDados'
import './styles.css'

// Os perfis do autor, embaixo da apresentacao: cada um com a logo da rede e o nome de usuario. O leitor
// de tela, que nao ve a logo, ouve tambem o nome da rede.
function RedesSociais() {
  return (
    <ul className="redes-sociais">
      {REDES_DO_AUTOR.map(({ nome, usuario, endereco, logo }) => (
        <li key={nome}>
          <LinkExterno href={endereco} aria-label={`${nome}: ${usuario}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={logo} />
            </svg>
            {usuario}
          </LinkExterno>
        </li>
      ))}
    </ul>
  )
}

export default RedesSociais
