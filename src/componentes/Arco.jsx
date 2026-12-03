import { ESCALA, FAIXAS, faixaDe, numero } from '../lib/faixas.js';

const CENTRO = 160;
const RAIO = 132;
const ESPESSURA = 24;
const INICIO = 190; // graus, sentido anti-horário a partir da direita
const VARREDURA = 200;
// Folga nas pontas: metade da espessura (ponta arredondada) mais 3px de respiro, em graus.
const FOLGA = ((ESPESSURA / 2 + 3) / RAIO) * (180 / Math.PI);

const giro = (imc) => {
  const limitado = Math.min(Math.max(imc, ESCALA.min), ESCALA.max);
  return ((limitado - ESCALA.min) / (ESCALA.max - ESCALA.min)) * VARREDURA;
};
// O marcador respeita a mesma folga dos segmentos, para nunca sair da sua faixa.
const giroDoMarcador = ({ imc, classificacao }) => {
  const { de, ate } = faixaDe(classificacao);
  return Math.min(Math.max(giro(imc), giro(de) + FOLGA), giro(ate) - FOLGA);
};
const ponto = (graus, raio = RAIO) => {
  const rad = ((INICIO - graus) * Math.PI) / 180;
  return [CENTRO + raio * Math.cos(rad), CENTRO - raio * Math.sin(rad)];
};
const segmento = (de, ate) => {
  const [x1, y1] = ponto(giro(de) + FOLGA);
  const [x2, y2] = ponto(giro(ate) - FOLGA);
  return `M${x1} ${y1}A${RAIO} ${RAIO} 0 0 1 ${x2} ${y2}`;
};

/** Arco com as quatro faixas do IMC em escala proporcional e o marcador na posição atual. */
export function Arco({ atual, anterior }) {
  const [mx, my] = ponto(0);
  return (
    <svg className="arco" viewBox="0 0 320 204" aria-hidden="true">
      {FAIXAS.map((faixa) => {
        const ativa = faixa.nome === atual?.classificacao;
        return (
          <path
            key={faixa.nome} d={segmento(faixa.de, faixa.ate)} fill="none"
            stroke={ativa ? faixa.cor : 'var(--trilho)'} strokeOpacity={ativa ? 0.5 : 1}
            strokeWidth={ESPESSURA} strokeLinecap="round"
          />
        );
      })}
      {FAIXAS.slice(1).map(({ de }) => {
        const [x, y] = ponto(giro(de), RAIO - 29);
        return <text key={de} x={x} y={y + 4} textAnchor="middle">{numero(de, de % 1 ? 1 : 0)}</text>;
      })}
      {atual && (
        <g
          key={atual.id} className="marcador"
          style={{ '--ate': `${giroDoMarcador(atual)}deg`, '--de': `${anterior ? giroDoMarcador(anterior) : FOLGA}deg` }}
        >
          <circle cx={mx} cy={my} r={ESPESSURA / 2} fill={faixaDe(atual.classificacao).cor} />
          <circle cx={mx} cy={my} r="4.5" fill="#fff" />
        </g>
      )}
    </svg>
  );
}
