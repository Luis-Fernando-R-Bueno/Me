import type { Rede } from '../../dados/redesDados'

type LogoRedeProps = {
  rede: Rede
  // Largura e altura, em px.
  tamanho?: number
}

// A logo de uma rede, na cor do texto em volta. So visual: o nome da rede vem do link.
function LogoRede({ rede, tamanho = 18 }: LogoRedeProps) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} fill="currentColor" aria-hidden="true">
      <path d={rede.logo} />
    </svg>
  )
}

export default LogoRede
