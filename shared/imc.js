/**
 * Regras de negócio do IMC. Módulo puro: não conhece HTTP, React nem navegador.
 *
 * É usado em dois lugares:
 *   - na API (api/imc.js), que faz o cálculo oficial;
 *   - no app, somente quando a API está inacessível (uso offline).
 * Ter uma única fonte garante que os dois caminhos deem o mesmo resultado.
 */

const ALTURA_MAXIMA_METROS = 3;
const PESO_MAXIMO_KG = 700;

export function validarEntrada(peso, altura) {
  const erros = [];

  if (typeof peso !== 'number' || !Number.isFinite(peso)) {
    erros.push('Informe o peso em quilogramas, por exemplo 70,5.');
  } else if (peso <= 0 || peso > PESO_MAXIMO_KG) {
    erros.push(`O peso deve ser maior que 0 e no máximo ${PESO_MAXIMO_KG} kg.`);
  }

  if (typeof altura !== 'number' || !Number.isFinite(altura)) {
    erros.push('Informe a altura em metros, por exemplo 1,75.');
  } else if (altura <= 0 || altura > ALTURA_MAXIMA_METROS) {
    erros.push(`A altura deve ser em metros, entre 0 e ${ALTURA_MAXIMA_METROS}. Exemplo: 1,75.`);
  }

  return erros;
}

/** IMC = peso / altura², arredondado em 2 casas decimais. */
export function calcularImc(peso, altura) {
  return Math.round((peso / (altura * altura)) * 100) / 100;
}

/**
 * O enunciado repete 24,9 em Normal e Sobrepeso e não diz onde cai exatamente 30.
 * Interpretação adotada: 24,9 ainda é Normal e 30 ainda é Sobrepeso.
 */
export function classificarImc(imc) {
  if (imc < 18.5) return 'Magreza';
  if (imc <= 24.9) return 'Normal';
  if (imc <= 30) return 'Sobrepeso';
  return 'Obesidade';
}

/** Converte número ou texto (inclusive "1,75") em número; undefined se vazio. */
export function paraNumero(valor) {
  if (typeof valor === 'number') return valor;
  if (typeof valor === 'string' && valor.trim() !== '') return Number(valor.trim().replace(',', '.'));
  return undefined;
}

/** Valida, calcula e classifica. Retorna { erros } ou { resultado }. */
export function avaliar(entrada) {
  const peso = paraNumero(entrada?.peso);
  const altura = paraNumero(entrada?.altura);
  const erros = validarEntrada(peso, altura);
  if (erros.length > 0) return { erros };

  const imc = calcularImc(peso, altura);
  return { resultado: { peso, altura, imc, classificacao: classificarImc(imc) } };
}
