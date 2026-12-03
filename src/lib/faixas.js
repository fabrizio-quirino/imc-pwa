/** Limites usados no desenho do arco e do gráfico. A classificação em si vem de shared/imc.js. */
export const ESCALA = { min: 14, max: 40 };

export const FAIXAS = [
  { nome: 'Magreza', de: 14, ate: 18.5, cor: 'var(--magreza)', descricao: 'Abaixo de 18,5 kg/m²' },
  { nome: 'Normal', de: 18.5, ate: 24.9, cor: 'var(--normal)', descricao: 'De 18,5 a 24,9 kg/m²' },
  { nome: 'Sobrepeso', de: 24.9, ate: 30, cor: 'var(--sobrepeso)', descricao: 'Acima de 24,9 até 30 kg/m²' },
  { nome: 'Obesidade', de: 30, ate: 40, cor: 'var(--obesidade)', descricao: 'Acima de 30 kg/m²' },
];

export const faixaDe = (classificacao) => FAIXAS.find((f) => f.nome === classificacao);

/** Intervalo de peso que corresponde à faixa Normal para uma altura. */
export const pesoNormal = (altura) => ({
  de: Math.ceil(18.5 * altura * altura * 10) / 10,
  ate: Math.floor(24.9 * altura * altura * 10) / 10,
});

export const numero = (valor, casas = 1) =>
  valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

export const dataCurta = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '');

export const dataLonga = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
