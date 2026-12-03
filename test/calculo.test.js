import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { calcular } from '../src/lib/calculo.js';

const fetchOriginal = globalThis.fetch;
afterEach(() => { globalThis.fetch = fetchOriginal; });

const entrada = { peso: '70', altura: '1,75' };

test('com a API no ar, usa a resposta dela', async () => {
  globalThis.fetch = async () => Response.json({ peso: 70, altura: 1.75, imc: 22.86, classificacao: 'Normal' });
  assert.equal((await calcular(entrada)).resultado.origem, 'api');
});

test('sem rede, calcula no aparelho com a mesma regra', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  const { resultado } = await calcular(entrada);
  assert.equal(resultado.imc, 22.86);
  assert.equal(resultado.origem, 'aparelho');
});

test('com a API falhando (500), também calcula no aparelho', async () => {
  globalThis.fetch = async () => new Response('erro', { status: 500 });
  assert.equal((await calcular(entrada)).resultado.origem, 'aparelho');
});

test('erro de validação da API chega à tela, sem cair no cálculo local', async () => {
  globalThis.fetch = async () => Response.json({ erros: ['Peso inválido.'] }, { status: 400 });
  assert.deepEqual(await calcular(entrada), { erros: ['Peso inválido.'] });
});
