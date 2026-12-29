// Tela de um registro (/posts/<slug> e /shower-thought/<slug>). So composicao: a barra de progresso
// da leitura (so nesta tela), a flecha de volta para a lista da secao, o titulo, o resumo e a data, o
// texto e o anterior e o seguinte da secao, na coluna no meio da pagina. Um endereco sem arquivo abre a
// pagina nao encontrada.
import { useParams } from 'react-router-dom'
import BarraDeProgresso from './componentes/barraDeProgresso'
import CabecalhoPagina from '../../componentes/cabecalhoPagina'
import useDadosPagina from '../../hooks/useDadosPagina'
import DataRegistro from './componentes/dataRegistro'
import type { Registro as DadosRegistro } from '../../dados/lerRegistro'
import Paginacao from './componentes/paginacao'
import { registroDoEndereco, vizinhos } from '../../dados/registrosDados'
import { secaoDoId, type IdSecao } from '../../dados/secoesDados'
import TextoRegistro from './componentes/textoRegistro'
import VoltarParaSecao from './componentes/voltarParaSecao'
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
