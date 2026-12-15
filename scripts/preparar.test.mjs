// Testes do acerto do computador (npm run test, na raiz, roda com o node --test).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { avisoDoGit, semQuebraDoSistema, versaoAtende } from './preparar.mjs'

test('versaoAtende compara as tres partes da versao', () => {
  assert.equal(versaoAtende('v24.15.0', '24.15.0'), true)
  assert.equal(versaoAtende('24.16.1', '24.15.0'), true)
  assert.equal(versaoAtende('25.0.0', '24.15.0'), true)
  assert.equal(versaoAtende('24.14.1', '24.15.0'), false)
  assert.equal(versaoAtende('23.99.99', '24.15.0'), false)
})

test('semQuebraDoSistema ignora só a diferença entre CRLF e LF', () => {
  assert.equal(semQuebraDoSistema('a\r\nb\r\n'), 'a\nb\n')
  assert.equal(semQuebraDoSistema('a\nb\n'), 'a\nb\n')
})

test('avisoDoGit diz o que falta de cada lado, ou nada quando estão iguais', () => {
  assert.equal(avisoDoGit(0, 0), null)
  assert.match(avisoDoGit(0, 1), /1 commit atrás do GitHub/)
  assert.match(avisoDoGit(2, 0), /2 commits daqui ainda não foram para o GitHub/)
  assert.match(avisoDoGit(1, 3), /se separaram: 3 commits do GitHub não estão aqui, e 1 commit daqui não está lá/)
})
