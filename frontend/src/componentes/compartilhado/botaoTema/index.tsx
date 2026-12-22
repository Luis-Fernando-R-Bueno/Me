import { Moon, Sun } from 'lucide-react'
import { escolherTema, useTema, type Tema } from '../temaDoSite'
import './styles.css'

// Troca as cores com um esmaecer curto, onde o navegador sabe fazer (View Transitions) e o sistema
// nao pede menos movimento; nos outros, na hora.
function trocarTema(proximo: Tema) {
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if ('startViewTransition' in document && !semMovimento) {
    document.startViewTransition(() => escolherTema(proximo))
  } else {
    escolherTema(proximo)
  }
}

// O botao do modo escuro, no topo, ao lado do GitHub: ligado (aria-pressed) no tema escuro. A lua (no
// claro) e o sol (no escuro) trocam pelo CSS, pela classe do <html>, para a pagina gerada no build ja
// abrir com o icone certo.
function BotaoTema() {
  const tema = useTema()
  const escuro = tema === 'escuro'

  return (
    <button
      type="button"
      className="botao botao-tema"
      aria-pressed={escuro}
      title={escuro ? 'Voltar ao modo claro' : 'Mudar para o modo escuro'}
      onClick={() => trocarTema(escuro ? 'claro' : 'escuro')}
    >
      <Moon className="botao-tema__icone botao-tema__lua" size={18} aria-hidden="true" />
      <Sun className="botao-tema__icone botao-tema__sol" size={18} aria-hidden="true" />
      <span className="visualmente-oculto">Modo escuro</span>
    </button>
  )
}

export default BotaoTema
