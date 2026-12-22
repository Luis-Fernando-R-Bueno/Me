// Tela de um registro (/posts/<slug> e /shower-thought/<slug>). So composicao: a barra de progresso
// da leitura (so nesta tela), a flecha de volta para a lista da secao, a etiqueta da secao, o titulo,
// o resumo e a data, o sumario dos subtitulos ao lado do texto e o anterior e o seguinte da secao. Um
// endereco sem arquivo abre a pagina nao encontrada.
import { useParams } from 'react-router-dom'
import BarraDeProgresso from '../../componentes/compartilhado/barraDeProgresso'
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import Sumario from '../../componentes/compartilhado/sumario'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import DataRegistro from '../../componentes/registros/dataRegistro'
import type { Registro as DadosRegistro } from '../../componentes/registros/lerRegistro'
import Paginacao from '../../componentes/registros/paginacao'
import { registroDoEndereco, vizinhos } from '../../componentes/registros/registrosDados'
import { secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'
import TextoRegistro from '../../componentes/registros/textoRegistro'
import { titulosDoTexto } from '../../componentes/registros/titulosDoTexto'
import VoltarParaSecao from '../../componentes/registros/voltarParaSecao'
import NaoEncontrada from '../naoEncontrada'
import './styles.css'

// Com menos subtitulos que isso, o texto fica sem o sumario.
const SUBTITULOS_PARA_O_SUMARIO = 2

function Registro({ secao }: { secao: IdSecao }) {
  const registro = registroDoEndereco(secao, useParams().slug)
  return registro === null ? <NaoEncontrada /> : <TelaRegistro registro={registro} />
}

function TelaRegistro({ registro }: { registro: DadosRegistro }) {
  const { titulo, resumo, data, texto } = registro
  const secao = secaoDoId(registro.secao)
  const { anterior, proximo } = vizinhos(registro)
  const subtitulos = titulosDoTexto(texto)
  useDadosPagina(resumo)

  return (
    <>
      <BarraDeProgresso />
      <article className="registro">
        <CabecalhoPagina
          compacto
          selo={
            <>
              <secao.Icone size={14} strokeWidth={2.25} aria-hidden="true" />
              {secao.titulo}
            </>
          }
          corDoSelo={secao.cor}
          titulo={titulo}
          descricao={resumo}
          antes={<VoltarParaSecao secao={secao} />}
        >
          <DataRegistro data={data} />
        </CabecalhoPagina>
        <div className="conteudo registro__corpo">
          {subtitulos.length >= SUBTITULOS_PARA_O_SUMARIO && (
            <Sumario rotulo="Nesta página" itens={subtitulos.map(({ id, titulo: subtitulo }) => ({ id, titulo: subtitulo }))} />
          )}
          <TextoRegistro texto={texto} />
        </div>
      </article>
      <Paginacao anterior={anterior} proximo={proximo} />
    </>
  )
}

export default Registro
