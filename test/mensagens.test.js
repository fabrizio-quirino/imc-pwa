import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mensagemDoResultado } from '../src/lib/mensagens.js';

const medida = (imc, classificacao) => ({ imc, classificacao });

test('primeira medida tem uma frase própria para cada faixa', () => {
  const frases = ['Magreza', 'Normal', 'Sobrepeso', 'Obesidade'].map((c) => mensagemDoResultado(medida(20, c)));
  assert.equal(new Set(frases.filter(Boolean)).size, 4);
});

test('reconhece a entrada na faixa Normal', () => {
  assert.match(mensagemDoResultado(medida(24.8, 'Normal'), medida(25.3, 'Sobrepeso')), /entrou na faixa Normal/);
});

test('queda do IMC aproxima no Sobrepeso, mas não na Magreza', () => {
  assert.match(mensagemDoResultado(medida(27, 'Sobrepeso'), medida(28, 'Sobrepeso')), /mais perto/);
  assert.match(mensagemDoResultado(medida(17, 'Magreza'), medida(18, 'Magreza')), /abaixo/);
  assert.match(mensagemDoResultado(medida(18, 'Magreza'), medida(17, 'Magreza')), /mais perto/);
});
