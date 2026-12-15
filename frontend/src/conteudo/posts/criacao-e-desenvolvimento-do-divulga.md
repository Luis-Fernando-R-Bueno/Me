---
titulo: A criação e o desenvolvimento do Divulga
data: 2026-12-14
resumo: Como nasceu a agenda de eventos de Tupã, o que ela faz e o que aprendi em um mês de desenvolvimento.
---

O [Divulga](https://divulga-tupa.vercel.app) é a agenda de eventos de Tupã (SP). A ideia é simples: reunir num só lugar os shows, as feiras, os esportes, a fé e a cultura da cidade, e dar a quem organiza um lugar para divulgar o próprio evento.

## O problema

Em Tupã, a divulgação dos eventos fica espalhada entre redes sociais, grupos de mensagens, cartazes e as páginas de cada organizador. Quem procura o que fazer num fim de semana precisa olhar em vários lugares, e quem organiza depende do alcance das próprias redes.

> Tudo que acontece em Tupã, num só lugar.

Essa frase virou o título da página inicial, e ela resume bem o que eu queria construir.

## A aposta: competição entre organizadores

O que diferencia o Divulga de uma agenda comum é a competição. Cada evento disputa a atenção do público por visualizações, em rankings da semana, do mês e de todos os tempos, e rende insígnias para o perfil de quem organiza. Assim, os próprios organizadores compartilham as páginas dos eventos e trazem movimento ao site.

Uma regra eu defini logo no começo: **pagar nunca compra audiência**. Os planos vendem capacidade de publicação, nunca visualizações, posição nos rankings ou destaque.

| Plano | Preço | Eventos ativos |
|---|---|---|
| Gratuito | R$ 0 | 1 por vez |
| Pro | R$ 19,90/mês | até 3 |
| Pro Max | R$ 39,90/mês | sem limite |

Para o público, o site é sempre gratuito.

## Como está construído

O repositório é um monorepositório, com o frontend, o backend e a documentação juntos:

- **Frontend:** React 19, TypeScript 7 e Vite 8, com CSS puro separado por componente.
- **Backend:** Node.js 24 com Express 5, MySQL 8, Drizzle ORM e Better Auth para o login.
- **Qualidade:** Vitest, Testing Library e ESLint, rodando a cada envio para o GitHub.

No computador, um único comando acerta as dependências e sobe o site e o servidor juntos:

```bash
npm run dev
```

O site publicado na Vercel ainda roda uma demonstração, com dados de exemplo, enquanto a hospedagem do servidor não fica pronta.

## O que aprendi

Em um mês foram mais de 180 commits, e alguns aprendizados ficaram:

1. **Documentar o estado atual, e não o histórico.** O `docs/sobre o projeto.md` descreve o site como ele é hoje, e o `docs/ideias.md` guarda só o que falta fazer.
2. **Telas só compõem componentes.** Cada parte da tela fica em `componentes/<área>/<nome>`, com o próprio CSS e os testes ao lado.
3. **Menos insistência, mais clareza.** Tirei os convites repetidos para cadastrar: o menu e um ponto por página bastam.

O Divulga segue em construção, e a próxima etapa é colocar o servidor no ar.
