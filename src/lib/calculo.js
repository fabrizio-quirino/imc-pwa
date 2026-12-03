import { avaliar } from '../../shared/imc.js';

const ESPERA_MAXIMA_MS = 6000;

/**
 * Pede o cálculo à API. Se ela estiver inacessível (sem rede, lenta ou com falha),
 * usa a mesma regra no aparelho e registra isso em `origem`, para a tela poder avisar.
 */
export async function calcular(entrada) {
  try {
    const resposta = await fetch('/api/imc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entrada),
      signal: AbortSignal.timeout(ESPERA_MAXIMA_MS),
    });
    if (resposta.status === 400) return { erros: (await resposta.json()).erros };
    if (!resposta.ok) throw new Error(`API respondeu ${resposta.status}`);
    return { resultado: { ...(await resposta.json()), origem: 'api' } };
  } catch {
    const { erros, resultado } = avaliar(entrada);
    return erros ? { erros } : { resultado: { ...resultado, origem: 'aparelho' } };
  }
}
