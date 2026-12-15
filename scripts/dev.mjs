// Acerta este computador (scripts/preparar.mjs) e sobe o site em http://localhost:5191. A porta e
// so do Me (o Vite a le do frontend/vite.config.js e para, com o aviso, se ela estiver
// ocupada). Ctrl+C encerra.
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { preparar } from './preparar.mjs'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

if (!(await preparar())) {
  console.error('Nada foi aberto.')
  process.exit(1)
}

const site = spawn(npm, ['--prefix', 'frontend', 'run', 'dev'], {
  cwd: raiz,
  stdio: 'inherit',
  shell: process.platform === 'win32',
})

site.on('exit', (codigo) => process.exit(codigo ?? 0))
