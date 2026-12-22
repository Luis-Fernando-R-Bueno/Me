import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../rotas'
import { formatarDataCurta } from '../../compartilhado/datas'
import type { Registro } from '../lerRegistro'
import { secaoDoId } from '../secoesDados'
import TextoNaLista from '../textoNaLista'
import './styles.css'

type ListaRegistrosProps = {
  registros: Registro[]
}

// O titulo, o resumo e a data de um registro, como aparecem numa linha da lista.
function Resumo({ titulo, resumo, data }: Registro) {
  return (
    <>
      <span className="lista-registros__textos">
        <span className="lista-registros__titulo">{titulo}</span>
        <span className="lista-registros__resumo">{resumo}</span>
      </span>
      <time className="lista-registros__data" dateTime={data}>
        {formatarDataCurta(data)}
      </time>
    </>
  )
}

// Uma lista de registros, na ordem recebida, separados por linhas finas. O de uma secao que abre na
// lista (os shower thoughts) abre e fecha ali mesmo, pelo "+" (details), com o texto e o link para a
// pagina dele; o das outras secoes e um link, com a seta, para a pagina dele.
function ListaRegistros({ registros }: ListaRegistrosProps) {
  return (
    <ul className="lista-registros">
      {registros.map((registro) => {
        const endereco = rotaDoRegistro(registro.secao, registro.slug)

        return (
          <li key={`${registro.secao}/${registro.slug}`} className="lista-registros__item">
            {secaoDoId(registro.secao).abreNaLista ? (
              <details className="lista-registros__aberto">
                <summary className="lista-registros__linha">
                  <Resumo {...registro} />
                  <Plus className="lista-registros__icone lista-registros__mais" size={20} strokeWidth={2.25} aria-hidden="true" />
                </summary>
                <div className="lista-registros__texto">
                  <TextoNaLista texto={registro.texto} resumo={registro.resumo} />
                  <Link to={endereco} className="link-seta botao--seta">
                    <span className="botao__texto">Abrir a página</span>
                    <ArrowRight className="botao__seta" size={16} strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                </div>
              </details>
            ) : (
              <Link to={endereco} className="lista-registros__linha">
                <Resumo {...registro} />
                <ArrowRight className="lista-registros__icone lista-registros__seta" size={20} strokeWidth={2.25} aria-hidden="true" />
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default ListaRegistros
