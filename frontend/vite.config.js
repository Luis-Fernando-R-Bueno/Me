import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A porta do Me e so dele (5191), para nao bater com as de outros projetos abertos no mesmo
// computador (a padrao do Vite e a 5173). Com a porta ocupada, o Vite para em vez de pular para a
// seguinte, e o aviso diz qual e.
const PORTA_DO_SITE = 5191

// O endereco publicado, sem a barra no fim: base do link canonico e da previa de link. No build da
// Vercel, e o dominio de producao do projeto (VERCEL_PROJECT_PRODUCTION_URL, o mesmo tambem nas
// versoes de previa); fora dela, o do computador. Como VITE_ENDERECO_DO_SITE, chega ao codigo
// (import.meta.env) e ao index.html (%VITE_ENDERECO_DO_SITE%).
process.env.VITE_ENDERECO_DO_SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : `http://localhost:${PORTA_DO_SITE}`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: PORTA_DO_SITE,
    strictPort: true,
  },
  // Testes (Vitest): ficam ao lado do codigo que testam, em src. Os *.test.ts (funcoes puras)
  // rodam no Node; os *.test.tsx (telas e hooks) pedem o navegador simulado no topo do arquivo
  // (`// @vitest-environment jsdom`). src/configuracaoTestes.ts completa o que o jsdom nao tem.
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/configuracaoTestes.ts'],
    // describe, it e expect sao globais: os testes nao importam de 'vitest'. No Windows, o
    // terminal pode abrir a pasta como "c:\..." (o do VS Code faz isso), e o import 'vitest'
    // do teste carregava uma segunda copia do Vitest (por "c:" e por "C:"), o que quebrava todos
    // os testes antes de rodar ("Vitest failed to find the current suite").
    globals: true,
  },
})
