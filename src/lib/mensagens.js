const FRASES = {
  Magreza: 'Seu IMC está abaixo da faixa Normal. Vale conversar com um profissional de saúde.',
  Normal: 'Seu IMC está na faixa Normal. Continue acompanhando.',
  Sobrepeso: 'Seu IMC está acima da faixa Normal. Um profissional de saúde pode avaliar o quadro completo.',
  Obesidade: 'Seu IMC está na faixa mais alta. Procure um profissional de saúde para uma avaliação completa.',
};

/**
 * Frase exibida abaixo do resultado. Descreve a situação sem culpa e sem diagnóstico.
 *
 * @param {{ imc: number, classificacao: string }} atual     medida mais recente
 * @param {{ imc: number, classificacao: string } | undefined} anterior  medida anterior, se houver
 * @returns {string}
 */
export function mensagemDoResultado(atual, anterior) {
  if (anterior && anterior.classificacao !== atual.classificacao && atual.classificacao === 'Normal') {
    return 'Você entrou na faixa Normal desde a última medida. Continue acompanhando.';
  }

  // Aproximar-se da faixa Normal é subir na Magreza e descer no Sobrepeso e na Obesidade.
  const mudanca = anterior ? atual.imc - anterior.imc : 0;
  const aproximou = atual.classificacao === 'Magreza' ? mudanca > 0 : mudanca < 0;
  if (atual.classificacao !== 'Normal' && aproximou) {
    return 'Seu IMC está mais perto da faixa Normal do que na última medida. Siga com orientação profissional.';
  }

  return FRASES[atual.classificacao];
}
