// Tela de um registro (/posts/<slug> e /shower-thought/<slug>). So composicao: a barra de progresso
// da leitura (so nesta tela), a flecha de volta para a lista da secao, o titulo, o resumo e a data, o
// texto e o anterior e o seguinte da secao, na coluna no meio da pagina. Um endereco sem arquivo abre a
// pagina nao encontrada.
import { useParams } from 'react-router-dom'
import BarraDeProgresso from '../../componentes/compartilhado/barraDeProgresso'
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import DataRegistro from '../../componentes/registros/dataRegistro'
import type { Registro as DadosRegistro } from '../../componentes/registros/lerRegistro'
import Paginacao from '../../componentes/registros/paginacao'
import { registroDoEndereco, vizinhos } from '../../componentes/registros/registrosDados'
import { secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'
import TextoRegistro from '../../componentes/registros/textoRegistro'
import VoltarParaSecao from '../../componentes/registros/voltarParaSecao'
import NaoEncontrada from '../naoEncontrada'
import './styles.css'

function Registro({ secao }: { secao: IdSecao }) {
  const registro = registroDoEndereco(secao, useParams().slug)
  return registro === null ? <NaoEncontrada /> : <TelaRegistro registro={registro} />
}

function TelaRegistro({ registro }: { registro: DadosRegistro }) {
  const { titulo, resumo, data, texto } = registro
  const secao = secaoDoId(registro.secao)
  const { anterior, proximo } = vizinhos(registro)
  useDadosPagina(resumo)

  return (
    <>
      <BarraDeProgresso />
      <article className="registro">
        <CabecalhoPagina
          compacto
          animado={false}
          coluna
          titulo={titulo}
          descricao={resumo}
          antes={<VoltarParaSecao secao={secao} />}
        >
          <DataRegistro data={data} />
        </CabecalhoPagina>
        <div className="conteudo conteudo--coluna">
          <TextoRegistro texto={texto} />
        </div>
      </article>
      <Paginacao anterior={anterior} proximo={proximo} />
    </>
  )
}

export default Registro
