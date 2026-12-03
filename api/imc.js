import { avaliar } from '../shared/imc.js';

/**
 * POST /api/imc  (função serverless da Vercel, assinatura Web Request/Response)
 * Corpo: { "peso": 70, "altura": 1.75 }
 * 200:   { "peso": 70, "altura": 1.75, "imc": 22.86, "classificacao": "Normal" }
 * 400:   { "erros": ["..."] }
 */
export async function POST(request) {
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erros: ['O corpo da requisição deve ser um JSON válido.'] }, { status: 400 });
  }

  const { erros, resultado } = avaliar(corpo);
  return erros ? Response.json({ erros }, { status: 400 }) : Response.json(resultado);
}
