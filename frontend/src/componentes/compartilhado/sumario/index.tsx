import type { LucideIcon } from 'lucide-react'
import useSecaoAtual from '../useSecaoAtual'
import './styles.css'

export type ItemSumario = {
  // O id da parte da pagina para onde o item leva.
  id: string
  titulo: string
  // A cor do quadradinho do icone (ex.: "lima", da classe .cor-lima).
  cor?: string
  Icone?: LucideIcon
  // Quantos itens a parte tem, so na tela (o leitor de tela ja ouve o numero em outro lugar).
  contagem?: number
}

type SumarioProps = {
  rotulo: string
  itens: ItemSumario[]
}

// O sumario fixo ao lado do conteudo enquanto a pagina rola: um link para cada parte, com o icone num
// quadradinho colorido e inclinado e a contagem. A parte que esta na tela fica em negrito
// (aria-current), como no sumario dos termos do Divulga; antes de medir a rolagem, a primeira. Some no
// celular (styles.css).
function Sumario({ rotulo, itens }: SumarioProps) {
  const atual = useSecaoAtual(itens.map(({ id }) => id)) ?? itens[0]?.id

  return (
    <nav className="sumario" aria-label={rotulo}>
      <ol>
        {itens.map(({ id, titulo, cor, Icone, contagem }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === atual ? 'location' : undefined}>
              {Icone && (
                <span className={`sumario__icone cor-${cor}`} aria-hidden="true">
                  <Icone size={17} strokeWidth={2.25} />
                </span>
              )}
              <span className="sumario__titulo">{titulo}</span>
              {contagem !== undefined && (
                <span className="sumario__contagem" aria-hidden="true">
                  {contagem}
                </span>
              )}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Sumario
