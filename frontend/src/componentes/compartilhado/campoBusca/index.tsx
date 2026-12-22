import { useRef } from 'react'
import { Search, X } from 'lucide-react'
import './styles.css'

type CampoBuscaProps = {
  id: string
  // Nome do campo para o leitor de tela (o rotulo fica escondido; a lupa e o texto de exemplo dizem o
  // que e na tela).
  rotulo: string
  placeholder: string
  valor: string
  aoAlterar: (valor: string) => void
}

// Busca grande, em pilula, com a lupa dentro, a esquerda. Com texto, aparece o botao "x", que apaga
// a busca e devolve o foco ao campo.
function CampoBusca({ id, rotulo, placeholder, valor, aoAlterar }: CampoBuscaProps) {
  const campo = useRef<HTMLInputElement>(null)

  function limpar() {
    aoAlterar('')
    campo.current?.focus()
  }

  return (
    <div className="campo-busca" role="search">
      <label htmlFor={id} className="visualmente-oculto">
        {rotulo}
      </label>
      <Search className="campo-busca__lupa" size={20} aria-hidden="true" />
      <input
        ref={campo}
        id={id}
        type="search"
        className="campo-busca__entrada"
        placeholder={placeholder}
        value={valor}
        onChange={(evento) => aoAlterar(evento.target.value)}
        autoComplete="off"
      />
      {valor && (
        <button type="button" className="campo-busca__limpar" onClick={limpar} aria-label="Limpar busca" title="Limpar busca">
          <X size={18} strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default CampoBusca
