// Deixa este computador igual aos outros onde o Me roda (npm run preparar; o npm run dev
// roda antes de subir). O codigo e os docs chegam pelo git; o que fica so em cada maquina e acertado
// aqui, sem perguntar:
// 0. o git: so um aviso quando este computador esta atras, a frente ou separado do GitHub;
// 1. a versao do Node: so um aviso quando e anterior a do projeto;
// 2. as dependencias do frontend, instaladas de novo quando o package-lock mudou.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const caminho = (relativo) => fileURLToPath(new URL(`../${relativo}`, import.meta.url))

// A versao do Node que todos os computadores usam (engines, no package.json da raiz): a menor que
// as dependencias aceitam (o jsdom dos testes pede a 24.15).
const NODE_MINIMO = JSON.parse(readFileSync(caminho('package.json'), 'utf8')).engines.node.replace(/^>=/, '')

// Se a versao (ex.: 24.14.1) e pelo menos a minima.
export function versaoAtende(versao, minima) {
  const [a, b] = [versao, minima].map((texto) => texto.replace(/^v/, '').split('.').map(Number))
  for (let indice = 0; indice < 3; indice += 1) {
    if ((a[indice] ?? 0) !== (b[indice] ?? 0)) {
      return (a[indice] ?? 0) > (b[indice] ?? 0)
    }
  }
  return true
}

function rodarNpm(args) {
  const { status } = spawnSync(npm, args, { cwd: raiz, stdio: 'inherit', shell: process.platform === 'win32' })
  return status === 0
}

// O texto do package-lock sem a diferenca de quebra de linha: o git pode trazer o arquivo com CRLF
// (no Windows) e o npm o grava com LF, sem mudar nada de verdade.
export function semQuebraDoSistema(texto) {
  return texto.replace(/\r\n/g, '\n')
}

// 2. Dependencias. A marca guarda o resumo (hash) do package-lock da ultima instalacao feita por
// aqui; sem ela (a primeira vez) ou com o package-lock diferente, instala.
function prepararDependencias() {
  for (const pasta of ['frontend']) {
    const trava = caminho(`${pasta}/package-lock.json`)
    const marca = caminho(`${pasta}/node_modules/.me-package-lock`)
    const resumo = () =>
      createHash('sha256')
        .update(semQuebraDoSistema(readFileSync(trava, 'utf8')))
        .digest('hex')
    const instalado = existsSync(marca) ? readFileSync(marca, 'utf8').trim() : ''

    if (existsSync(caminho(`${pasta}/node_modules`)) && instalado === resumo()) {
      continue
    }

    console.log(`Dependências de ${pasta}/: instalando (o package-lock mudou ou ainda não foram instaladas por aqui).`)
    const antes = readFileSync(trava, 'utf8')

    if (!rodarNpm(['install', '--prefix', pasta])) {
      console.error(`A instalação das dependências de ${pasta}/ falhou.`)
      return false
    }

    // Se o npm so trocou as quebras de linha do package-lock, ele volta como estava, para o git nao
    // mostrar o arquivo como mudado.
    const depois = readFileSync(trava, 'utf8')
    if (depois !== antes && semQuebraDoSistema(depois) === semQuebraDoSistema(antes)) {
      writeFileSync(trava, antes)
    }

    writeFileSync(marca, `${resumo()}\n`)
  }

  return true
}

// O aviso de quando este computador e o GitHub nao estao iguais (os commits que faltam de cada lado),
// ou null quando estao. Funcao pura, para os testes.
export function avisoDoGit(daqui, deLa) {
  const commits = (quantos) => (quantos === 1 ? '1 commit' : `${quantos} commits`)
  const esta = (quantos) => (quantos === 1 ? 'está' : 'estão')

  if (daqui > 0 && deLa > 0) {
    return `Este computador e o GitHub se separaram: ${commits(deLa)} do GitHub não ${esta(deLa)} aqui, e ${commits(daqui)} daqui não ${esta(daqui)} lá. Rode git pull (e resolva o que o git pedir) e depois git push.`
  }
  if (deLa > 0) {
    return `Este computador está ${commits(deLa)} atrás do GitHub (mudanças do outro computador). Rode git pull antes de mexer.`
  }
  if (daqui > 0) {
    return `${commits(daqui)} daqui ainda não ${daqui === 1 ? 'foi' : 'foram'} para o GitHub: o outro computador não ${daqui === 1 ? 'o' : 'os'} vê até o git push.`
  }
  return null
}

const rodarGit = (args, timeout) =>
  spawnSync('git', args, {
    cwd: raiz,
    encoding: 'utf8',
    timeout,
    // Sem pedir usuario e senha (nem no terminal nem na janela do Git Credential Manager): sem
    // credencial guardada, o fetch so falha.
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

// 0. O git: busca o que ha de novo no GitHub (git fetch, que nao mexe nos arquivos) e avisa quando
// este computador esta atras, a frente ou separado dele. So avisa: nunca puxa nem manda nada. Sem
// internet, sem credencial, sem o git ou sem um ramo no GitHub, segue em silencio.
export function conferirGit() {
  rodarGit(['fetch', '--quiet'], 10000)
  const { status, stdout } = rodarGit(['rev-list', '--left-right', '--count', 'HEAD...@{upstream}'], 5000)

  if (status !== 0) {
    return
  }

  const [daqui, deLa] = stdout.trim().split(/\s+/).map(Number)
  const aviso = avisoDoGit(daqui, deLa)
  if (aviso) {
    console.warn(aviso)
  }
}

export async function preparar() {
  console.log('Preparando este computador (dependências)...')

  conferirGit()

  // 1. So um aviso: o site roda, mas as dependencias podem se comportar diferente da outra maquina.
  if (!versaoAtende(process.versions.node, NODE_MINIMO)) {
    console.warn(
      `Node ${process.versions.node} neste computador; o projeto usa o ${NODE_MINIMO} ou mais novo. Atualize em https://nodejs.org (a versão LTS).`,
    )
  }

  return prepararDependencias()
}

// Rodado direto (npm run preparar).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit((await preparar()) ? 0 : 1)
}
