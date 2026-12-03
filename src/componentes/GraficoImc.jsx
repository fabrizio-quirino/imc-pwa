import { useLayoutEffect, useRef, useState } from 'react';
import { dataCurta, FAIXAS, faixaDe, numero } from '../lib/faixas.js';

const ALTURA = 210;
const MARGEM = { topo: 14, direita: 14, base: 26, esquerda: 34 };

/** Linha do IMC no tempo, com os limites das faixas como referência. */
export function GraficoImc({ medidas }) {
  const pontos = [...medidas].reverse();
  const caixa = useRef(null);
  const [largura, setLargura] = useState(340);
  const [escolhido, setEscolhido] = useState(null);

  // O SVG usa pixels reais, para o texto não encolher em telas estreitas.
  useLayoutEffect(() => {
    const observador = new ResizeObserver(([item]) => setLargura(item.contentRect.width));
    observador.observe(caixa.current);
    return () => observador.disconnect();
  }, []);

  const valores = pontos.map((p) => p.imc);
  const min = Math.min(...valores) - 1.5;
  const max = Math.max(...valores) + 1.5;
  const tempos = pontos.map((p) => new Date(p.data).getTime());
  const duracao = tempos.at(-1) - tempos[0];
  const util = largura - MARGEM.esquerda - MARGEM.direita;

  const x = (i) => MARGEM.esquerda + (duracao > 0 ? (tempos[i] - tempos[0]) / duracao : 0.5) * util;
  const y = (v) => MARGEM.topo + ((max - v) / (max - min)) * (ALTURA - MARGEM.topo - MARGEM.base);
  const limites = FAIXAS.slice(1).map((f) => f.de).filter((v) => v > min && v < max);

  const indice = Math.min(escolhido ?? pontos.length - 1, pontos.length - 1);
  const ativo = pontos[indice];

  const maisProximo = (evento) => {
    const px = evento.clientX - caixa.current.getBoundingClientRect().left;
    let melhor = 0;
    pontos.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(melhor) - px)) melhor = i; });
    setEscolhido(melhor);
  };
  const teclado = (evento) => {
    const passo = { ArrowLeft: -1, ArrowRight: 1 }[evento.key];
    if (!passo) return;
    evento.preventDefault();
    setEscolhido(Math.min(Math.max(indice + passo, 0), pontos.length - 1));
  };

  return (
    <figure className="grafico">
      <figcaption aria-live="polite">
        <strong>{numero(ativo.imc, 2)}</strong>
        <span><i style={{ background: faixaDe(ativo.classificacao).cor }} />{ativo.classificacao}, {dataCurta(ativo.data)}</span>
      </figcaption>
      <div
        ref={caixa} className="area" tabIndex={0} role="group"
        aria-label="Gráfico do IMC. Use as setas para percorrer as medidas."
        onPointerDown={maisProximo} onPointerMove={maisProximo} onKeyDown={teclado}
      >
        <svg width={largura} height={ALTURA} aria-hidden="true">
          {limites.map((v) => (
            <g key={v}>
              <line className="limite" x1={MARGEM.esquerda} x2={largura - MARGEM.direita} y1={y(v)} y2={y(v)} />
              <text x={MARGEM.esquerda - 8} y={y(v) + 4} textAnchor="end">{numero(v, v % 1 ? 1 : 0)}</text>
            </g>
          ))}
          <line className="cursor" x1={x(indice)} x2={x(indice)} y1={MARGEM.topo} y2={ALTURA - MARGEM.base} />
          <polyline className="linha" points={pontos.map((p, i) => `${x(i)},${y(p.imc)}`).join(' ')} />
          {pontos.map((p, i) => (
            <circle
              key={p.id} className="ponto" cx={x(i)} cy={y(p.imc)} r={i === indice ? 7 : 4.5}
              fill={faixaDe(p.classificacao).cor}
            />
          ))}
          <text x={MARGEM.esquerda} y={ALTURA - 6}>{dataCurta(pontos[0].data)}</text>
          {dataCurta(pontos[0].data) !== dataCurta(pontos.at(-1).data) && (
            <text x={largura - MARGEM.direita} y={ALTURA - 6} textAnchor="end">{dataCurta(pontos.at(-1).data)}</text>
          )}
        </svg>
      </div>
    </figure>
  );
}
