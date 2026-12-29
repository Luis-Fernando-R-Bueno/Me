import type { ComponentProps } from 'react'

// Um link para fora do site: abre em outra guia, e o site continua aberto na dela. O noopener impede a
// pagina aberta de mexer na guia do site. Os links entre paginas do site usam o Link do react-router.
function LinkExterno(props: ComponentProps<'a'>) {
  return <a {...props} target="_blank" rel="noopener" />
}

export default LinkExterno
