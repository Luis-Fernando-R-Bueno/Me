---
titulo: "Liora: trocando uma planilha por um site"
data: 2026-12-18
resumo: Como uma planilha de gastos pessoais virou um site que funciona sem internet e guarda tudo no próprio aparelho.
---

A [Liora](https://liora-rho.vercel.app) é um controle de gastos pessoais. Ela nasceu para substituir uma planilha de Excel e responder a uma pergunta só:

> Para onde meu dinheiro está indo neste mês?

## O que ela não é

Antes de escrever código, defini o que a Liora não seria: nem banco digital, nem fintech, nem painel corporativo. É uma ferramenta pessoal, para abrir, anotar um gasto e fechar.

Isso decidiu quase todo o resto. Para registrar um gasto, bastam a data, a categoria e o valor. A descrição é opcional.

## O que ela faz

- **Painel do mês:** o total gasto, o que sobra do salário e a categoria que mais pesou.
- **Gastos:** cadastro, edição, pesquisa e filtros por mês e categoria.
- **Histórico:** os meses que já fecharam, cada um com o seu resumo.
- **Configurações:** o salário e as categorias.

## Sem servidor, de propósito

Os dados ficam no `localStorage`, dentro do navegador, e não são enviados para nenhum servidor. O site também é um PWA: depois do primeiro acesso, abre sem internet.

| | Ganho | Custo |
|---|---|---|
| **Sem servidor** | Os gastos não saem do aparelho | O celular e o computador não conversam entre si |
| **Sem banco de dados** | Nada para manter no ar | Limpar os dados do navegador apaga tudo o que não foi exportado |

Para um controle pessoal, a troca me pareceu justa. Se a Liora crescer, a sincronização entre aparelhos é o próximo problema a resolver.

## O que aprendi

1. **Uma pergunta boa vale mais que uma lista de funções.** Ela ajuda a decidir o que entra e o que fica de fora.
2. **Dizer o que o projeto não é economiza trabalho.** Sem banco nem fintech no horizonte, a primeira versão coube em poucas telas.
3. **O visual também pode ser reaproveitado.** O fundo preto, as bordas secas e os painéis retangulares vieram de outro projeto meu, o Winged Lion.

O código está no [GitHub](https://github.com/Luis-Fernando-R-Bueno/Liora).
