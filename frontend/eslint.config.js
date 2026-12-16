import js from '@eslint/js'
import babelParser from '@babel/eslint-parser'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Regras do site, iguais para JavaScript e TypeScript.
const regrasDoSite = [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite]

// Parser do Babel so para ler o TypeScript (sem transformar nada). O `jsx` vale so nos .tsx: num
// .ts, ele confundiria um generico (`<T>`) com uma tag.
function leitorTypeScript(plugins) {
  return {
    parser: babelParser,
    parserOptions: {
      requireConfigFile: false,
      babelOptions: { babelrc: false, configFile: false, parserOpts: { plugins } },
    },
  }
}

export default defineConfig([
  globalIgnores(['dist', 'dist-ssr']),
  {
    files: ['**/*.{js,jsx}'],
    extends: regrasDoSite,
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  // TypeScript (.ts e .tsx), lido pelo parser do Babel. O typescript-eslint ainda nao aceita o
  // TypeScript 7; o Babel so tira os tipos e entrega o codigo para as mesmas regras do
  // JavaScript, inclusive as do react-hooks.
  {
    files: ['**/*.{ts,tsx}'],
    extends: regrasDoSite,
    languageOptions: { globals: globals.browser, ...leitorTypeScript(['typescript']) },
    rules: {
      // O parser do Babel nao entende os tipos: um tipo importado e usado so em anotacoes pareceria
      // sem uso, e um nome de tipo (ex.: HTMLElement) pareceria indefinido. Os dois ficam com o
      // tsc (`npm run typecheck`, com noUnusedLocals e noUnusedParameters no tsconfig.json).
      'no-unused-vars': 'off',
      'no-undef': 'off',
    },
  },
  {
    files: ['**/*.tsx'],
    languageOptions: leitorTypeScript(['typescript', 'jsx']),
  },
  // A entrada do build das paginas so roda no Node, no build: nunca passa pela troca rapida do
  // Vite (fast refresh), que pede arquivos so com componentes.
  {
    files: ['src/entradaServidor.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  // Testes (Vitest): describe, it e expect sao globais.
  {
    files: ['**/*.test.{ts,tsx}'],
    languageOptions: { globals: globals.vitest },
  },
])
