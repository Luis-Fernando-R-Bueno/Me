---
titulo: Uma lista para quem faz software de saúde no Brasil
data: 2026-12-17
resumo: O Awesome Healthcare Brasil reúne leis, padrões e ferramentas oficiais da saúde, com fonte e descrição para cada um.
---

Quem desenvolve software para a saúde no Brasil esbarra cedo em siglas: LGPD, SUS, ANS, TISS, CNES, SIGTAP. Cada uma tem um site oficial, e quase nenhum aponta para os outros.

O [Awesome Healthcare Brasil](https://github.com/Luis-Fernando-R-Bueno/awesome-healthcare-brasil) é uma lista aberta que junta essas referências num lugar só. São quase 200, em 23 categorias.

## Como a lista está organizada

Ela cresce em três direções, nesta ordem de prioridade:

1. **LGPD e privacidade:** leis, regulamentos e guias para tratar dados de saúde.
2. **Desenvolvimento de software:** APIs, padrões de interoperabilidade, terminologias e assinatura digital.
3. **Páginas e ferramentas oficiais:** os sistemas e cadastros usados no dia a dia do SUS e da saúde suplementar.

Um quarto grupo guarda as referências de apoio, como pesquisa, segurança da informação e inteligência artificial.

## Uma linha por referência

Cada item diz o que é, para que serve e quem publica:

```markdown
| [Nome](https://link-oficial) | O que é e para que serve. | Órgão |
```

A coluna do órgão parece detalhe, mas mostra quem tem a palavra final sobre o assunto. E a descrição não leva opinião nem propaganda.

## O problema dos links

Uma lista de links envelhece rápido. Por isso, toda segunda-feira uma verificação automática abre cada endereço e, se algum falhar, registra uma issue com o relatório.

A parte difícil foi separar o link quebrado do link que só recusa robôs. Alguns portais do governo abrem normalmente no navegador, mas respondem com erro aos servidores do GitHub, que ficam fora do Brasil. Esses ficam numa lista de exceções, cada um com o motivo anotado.

## Como ajudar

Sugestões são bem-vindas, e não é preciso saber Git: há um formulário para indicar uma referência e outro para avisar de um link quebrado. Os dois estão nas [issues do repositório](https://github.com/Luis-Fernando-R-Bueno/awesome-healthcare-brasil/issues).
