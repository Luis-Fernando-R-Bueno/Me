// Antes de a pagina aparecer: poe o tema escuro no <html> se a pessoa o escolheu (no botao do topo) ou,
// sem escolha, se o sistema esta no escuro. Fica num arquivo a parte, que o navegador roda no <head> antes de desenhar,
// porque o CSP do vercel.json nao deixa script dentro do HTML, e sem ele a pagina piscaria clara antes
// do React. A classe e a chave sao as de src/componentes/compartilhado/temaDoSite: ao mudar uma, mude a
// outra.
;(function () {
  var escolha = null
  try {
    escolha = localStorage.getItem('tema')
  } catch {
    // Sem acesso ao armazenamento, vale o sistema.
  }
  var escuro = escolha === 'escuro' || (escolha !== 'claro' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  if (escuro) {
    document.documentElement.classList.add('tema-escuro')
  }
})()
