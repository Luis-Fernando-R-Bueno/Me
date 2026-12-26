<div align="center">

# Luis Fernando Rodrigues Bueno

[![Validar](https://img.shields.io/github/actions/workflow/status/Luis-Fernando-R-Bueno/Me/validar.yml?branch=main&style=for-the-badge&label=validar&labelColor=1f2328&color=0b6e4f)](https://github.com/Luis-Fernando-R-Bueno/Me/actions/workflows/validar.yml)
![React](https://img.shields.io/badge/React-19-0b6e4f?style=for-the-badge&logo=react&logoColor=5fd0a5&labelColor=1f2328)
![TypeScript](https://img.shields.io/badge/TypeScript-7-0b6e4f?style=for-the-badge&logo=typescript&logoColor=5fd0a5&labelColor=1f2328)
![Vite](https://img.shields.io/badge/Vite-8-0b6e4f?style=for-the-badge&logo=vite&logoColor=5fd0a5&labelColor=1f2328)
![Vercel](https://img.shields.io/badge/Vercel-hospedagem-0b6e4f?style=for-the-badge&logo=vercel&logoColor=5fd0a5&labelColor=1f2328)
[![GitHub](https://img.shields.io/badge/GitHub-luis--fernando--r--bueno-0b6e4f?style=for-the-badge&logo=github&logoColor=5fd0a5&labelColor=1f2328)](https://github.com/luis-fernando-r-bueno)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-0b6e4f?style=for-the-badge&labelColor=1f2328)](LICENSE)

</div>

Olá! Eu sou Luis Fernando Rodrigues Bueno.

Este é o meu site pessoal, o lugar onde eu registro o que estou desenvolvendo e aprendendo. Aqui eu publico posts, com textos mais completos sobre os meus projetos e estudos, e shower thoughts, com ideias, anotações e reflexões curtas que aparecem no dia a dia.

## O que tem no site

- **Página inicial**: uma sequência de telas que reage à rolagem.
  - **Abertura**: a saudação "Olá! Eu sou Luis Fernando". Ela pode ser derrubada por uma bola de metal presa a um cabo, com física de verdade, e reconstruída com um botão: as letras voltam ao lugar uma a uma.
  - **Frase gigante**: um bloco vermelho com uma frase que corre pela tela e leva para o About.
  - **Espiral**: os registros mais recentes em cartões curvos, numa mola 3D. A câmera desce por ela conforme a página rola, e dá para girá-la arrastando com o mouse ou o dedo. Um botão à esquerda a transforma num carrossel, um anel com cada registro uma vez. No fim, um botão leva aos shower thoughts.
- **Posts** e **Shower thought**: as listas de cada seção, com busca, agrupadas por ano.
- **About**: quem eu sou.

Sem JavaScript, o site continua funcionando: as páginas são geradas prontas no build, e a espiral vira uma grade de cartões. Quem pede menos movimento ao sistema vê tudo parado.

## Escrever um registro

Cada registro é um arquivo Markdown em `frontend/src/conteudo/<seção>/<slug>.md`:
- **Seção**: a pasta, `posts` ou `shower-thought`.
- **Slug**: o nome do arquivo, que também vira o endereço da página. Só letras minúsculas sem acento, números e hífens.

O arquivo começa por um topo entre duas linhas com `---`:

```markdown
---
titulo: Para onde foi o dinheiro?
data: 2026-12-18
resumo: Uma planilha responde quanto. Eu queria saber onde.
---

O texto, em Markdown.
```

Um registro com data futura só aparece no site a partir dessa data. Um arquivo fora do formato faz os testes e o build falharem, com o caminho dele e o que falta, antes de chegar ao site.

## Rodar no computador

É preciso o [Node.js](https://nodejs.org) 24.15 ou mais novo.

```bash
npm run dev
```

O comando instala as dependências do `frontend/` quando o `package-lock.json` muda. Ele também avisa se o Node estiver desatualizado ou se o código estiver atrás do GitHub. Depois, sobe o site em http://localhost:5191.

| Comando | O que faz |
|---|---|
| `npm run dev` | Prepara o computador e sobe o site |
| `npm run preparar` | Só prepara o computador |
| `npm run lint` | Confere o estilo do código (ESLint) |
| `npm run typecheck` | Confere os tipos (TypeScript) |
| `npm run test` | Roda os testes (Vitest) |
| `npm run build` | Confere os registros e gera o site, com as páginas prontas, o `sitemap.xml`, o `robots.txt` e o `llms.txt` |

A cada envio para a `main` e em cada pull request, o GitHub Actions roda o lint, os tipos, os testes e o build.

## Tecnologias

React 19, TypeScript 7 e Vite 8, com React Router. Os textos são lidos com react-markdown e os blocos de código coloridos com highlight.js. A física da abertura é do Matter.js, os ícones são do Lucide, e as fontes são Anton e Inter Tight. O site é hospedado na Vercel.

## Licença

[MIT](LICENSE).
