import { Arco } from '../componentes/Arco.jsx';
import { CardInstalacao } from '../componentes/CardInstalacao.jsx';
import { dataLonga, faixaDe, numero, pesoNormal } from '../lib/faixas.js';
import { mensagemDoResultado } from '../lib/mensagens.js';

export function Resultado({ historico }) {
  const [atual, anterior] = historico.medidas;

  if (!atual) {
    return (
      <>
        <section className="painel">
          <div className="mostrador">
            <Arco />
            <h1 className="leitura convite">Qual é a sua faixa?</h1>
          </div>
          <p className="mensagem">Informe peso e altura para ver seu IMC em uma das quatro faixas.</p>
          <a className="botao" href="#medir">Fazer primeira medida</a>
        </section>
        <CardInstalacao />
      </>
    );
  }

  const faixa = faixaDe(atual.classificacao);
  const alvo = pesoNormal(atual.altura);
  const diferenca = anterior ? Math.round((atual.peso - anterior.peso) * 10) / 10 : null;

  return (
    <>
      <section className="painel" style={{ '--cor': faixa.cor }}>
        <div className="mostrador">
          <Arco atual={atual} anterior={anterior} />
          <h1 className="leitura">
            <span className="so-leitor">Seu IMC é </span>
            <strong>{numero(atual.imc, 2)}</strong>
            <span className="so-leitor">, </span>
            <span className="classe"><i />{atual.classificacao}</span>
          </h1>
        </div>
        <p className="faixa-descricao">{faixa.descricao}</p>
        <p className="mensagem">{mensagemDoResultado(atual, anterior)}</p>
      </section>

      <dl className="dados">
        <div>
          <dt>Peso</dt>
          <dd>{numero(atual.peso)} <small>kg</small></dd>
          {diferenca !== null && (
            <dd className="nota">
              {diferenca === 0 ? 'Igual à medida anterior'
                : `${numero(Math.abs(diferenca))} kg ${diferenca > 0 ? 'a mais' : 'a menos'} que antes`}
            </dd>
          )}
        </div>
        <div>
          <dt>Altura</dt>
          <dd>{numero(atual.altura, 2)} <small>m</small></dd>
        </div>
        <div className="largo">
          <dt>Peso na faixa Normal para sua altura</dt>
          <dd>{numero(alvo.de)} a {numero(alvo.ate)} <small>kg</small></dd>
        </div>
      </dl>

      <p className="rodape-medida">
        Medida de {dataLonga(atual.data)}.{' '}
        {atual.origem === 'api' ? 'Cálculo feito pela API.' : 'Calculado offline, neste aparelho.'}
      </p>
      <CardInstalacao />
    </>
  );
}
