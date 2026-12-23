import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ListaRegistros from '../listaRegistros'
import type { Registro } from '../lerRegistro'
import { idNaInicio, type Secao } from '../secoesDados'
import TituloSecao from '../tituloSecao'
import './styles.css'

// Quantos registros de cada secao aparecem na pagina inicial.
export const REGISTROS_NA_INICIO = 5

type SecaoDaInicioProps = {
  secao: Secao
  // Os registros da secao, do mais novo para o mais antigo.
  registros: Registro[]
}

// Uma secao na pagina inicial: o titulo com o icone, os mais recentes e o link para a lista inteira;
// sem nada publicado, "Em breve.".
function SecaoDaInicio({ secao, registros }: SecaoDaInicioProps) {
  const id = idNaInicio(secao)

  return (
    <section className="secao-da-inicio" aria-labelledby={id}>
      <TituloSecao id={id} titulo={secao.titulo} cor={secao.cor} Icone={secao.Icone} />
      {registros.length > 0 ? (
        <>
          <ListaRegistros registros={registros.slice(0, REGISTROS_NA_INICIO)} />
          <Link to={secao.rota} className="secao-da-inicio__mais link-seta botao--seta">
            <span className="botao__texto">{secao.verTudo}</span>
            <ArrowRight className="botao__seta" size={16} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </>
      ) : (
        <p className="secao-da-inicio__vazia">Em breve.</p>
      )}
    </section>
  )
}

export default SecaoDaInicio
