import type { LucideIcon } from 'lucide-react'
import './styles.css'

type TituloSecaoProps = {
  id: string
  titulo: string
  cor: string
  Icone: LucideIcon
}

// O h2 de uma parte da lista (uma secao na pagina inicial, um ano na lista da secao), com o icone num
// quadrado da cor da secao.
function TituloSecao({ id, titulo, cor, Icone }: TituloSecaoProps) {
  return (
    <h2 className="titulo-secao" id={id}>
      <span className={`titulo-secao__icone cor-${cor}`} aria-hidden="true">
        <Icone size={20} strokeWidth={2} />
      </span>
      {titulo}
    </h2>
  )
}

export default TituloSecao
