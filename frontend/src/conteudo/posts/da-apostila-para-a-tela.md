---
titulo: Da apostila para a tela
data: 2026-12-16
resumo: As decisões por trás do Consagra-te, o site que leva para o celular uma formação de 34 lições feita em papel.
---

O [Consagra-te](https://consagrate.vercel.app) leva para a internet a apostila de uma formação de consagração a Nossa Senhora, no caminho de São Luís Maria Grignion de Montfort. Eu fiz a formação, mas não a criei, e isso guiou o projeto: o site não muda o conteúdo, só leva o mesmo material para a tela.

## Aberto de verdade

Não há cadastro, login nem área restrita. Quem recebe o link de uma lição abre a lição. Cada barreira a menos é uma pessoa a mais que chega até o fim.

## O caderno continua sendo seu

Na apostila, cada lição termina com um espaço para escrever sobre o momento de oração. No site, ele virou o Diário espiritual, uma caixa de texto pautada.

O que a pessoa escreve fica só no navegador dela, separado por lição. Um texto desses não precisa passar por servidor nenhum.

## O que o papel não fazia

- **Evangelho do dia:** as leituras da missa, que mudam sozinhas a cada dia.
- **Santo Terço:** um passo a passo, com o desenho do terço e os mistérios de cada dia da semana.
- **Orações:** todas numa página só, para abrir quando precisar.

## Páginas que chegam prontas

O site é feito em React, que normalmente monta a página no navegador. Para buscadores e prévias de link, isso é um problema: eles podem encontrar uma página vazia.

A solução foi gerar o HTML de cada endereço no build:

```bash
vite build
vite build --ssr src/entradaServidor.tsx --outDir dist-ssr
node gerarPaginas.mjs
```

O navegador recebe a página com o texto já escrito, e o React assume a partir dali. Gostei tanto do resultado que este site funciona do mesmo jeito.

## Como está agora

As lições entram no site conforme a apostila é digitada, então ele ainda está em construção. O código está no [GitHub](https://github.com/Luis-Fernando-R-Bueno/Consagra-te).
