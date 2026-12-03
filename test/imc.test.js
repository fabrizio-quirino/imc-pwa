import assert from 'node:assert/strict';
import { test } from 'node:test';
import { avaliar, calcularImc, classificarImc, validarEntrada } from '../shared/imc.js';

test('calcularImc aplica peso / altura² com 2 casas decimais', () => {
  assert.equal(calcularImc(70, 1.75), 22.86);
  assert.equal(calcularImc(50, 1.8), 15.43);
  assert.equal(calcularImc(100, 1.7), 34.6);
});

test('classificarImc respeita os limites de cada faixa', () => {
  const casos = [
    [18.49, 'Magreza'], [18.5, 'Normal'], [24.9, 'Normal'], [24.91, 'Sobrepeso'],
    [30, 'Sobrepeso'], [30.01, 'Obesidade'],
  ];
  for (const [imc, esperado] of casos) assert.equal(classificarImc(imc), esperado, `IMC ${imc}`);
});

test('validarEntrada rejeita ausentes, não numéricos, zero e altura em centímetros', () => {
  assert.deepEqual(validarEntrada(70, 1.75), []);
  assert.equal(validarEntrada(undefined, undefined).length, 2);
  assert.equal(validarEntrada(NaN, 1.75).length, 1);
  assert.equal(validarEntrada(0, 1.75).length, 1);
  assert.equal(validarEntrada(70, 175).length, 1);
});

test('avaliar aceita textos com vírgula decimal', () => {
  assert.deepEqual(avaliar({ peso: '95,5', altura: '1,70' }).resultado, {
    peso: 95.5, altura: 1.7, imc: 33.04, classificacao: 'Obesidade',
  });
});
