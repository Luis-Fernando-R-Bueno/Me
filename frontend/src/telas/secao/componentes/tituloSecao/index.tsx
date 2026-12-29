import './styles.css'

type TituloSecaoProps = {
  id: string
  titulo: string
}

// O h2 de uma parte da lista (um ano na lista da secao).
function TituloSecao({ id, titulo }: TituloSecaoProps) {
  return (
    <h2 className="titulo-secao" id={id}>
      {titulo}
    </h2>
  )
}

export default TituloSecao
