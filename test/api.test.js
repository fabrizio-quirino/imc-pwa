import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from '../api/imc.js';

const enviar = (corpo) => POST(new Request('http://localhost/api/imc', {
  method: 'POST',
  body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
}));

test('POST /api/imc devolve IMC e classificação', async () => {
  const resposta = await enviar({ peso: 70, altura: 1.75 });
  assert.equal(resposta.status, 200);
  assert.deepEqual(await resposta.json(), { peso: 70, altura: 1.75, imc: 22.86, classificacao: 'Normal' });
});

test('POST /api/imc devolve 400 com a lista de erros', async () => {
  const resposta = await enviar({ peso: 'abc' });
  assert.equal(resposta.status, 400);
  assert.equal((await resposta.json()).erros.length, 2);
});

test('POST /api/imc devolve 400 para JSON malformado ou nulo', async () => {
  assert.equal((await enviar('{peso: 70')).status, 400);
  assert.equal((await enviar('null')).status, 400);
});
