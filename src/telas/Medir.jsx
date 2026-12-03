import { useState } from 'react';
import { Icone } from '../componentes/Icone.jsx';
import { paraNumero } from '../../shared/imc.js';
import { calcular } from '../lib/calculo.js';
import { numero } from '../lib/faixas.js';

/** Largura do texto em em: algarismos tabulares ocupam 0,6 e a vírgula, 0,3. */
const larguraDoTexto = (texto) =>
  [...texto].reduce((total, letra) => total + (/[.,]/.test(letra) ? 0.3 : 0.6), 0.1);

function Campo({ id, rotulo, unidade, valor, aoMudar, passo, casas, exemplo }) {
  const ajustar = (sinal) => {
    const base = paraNumero(valor);
    const partida = Number.isFinite(base) ? base : paraNumero(exemplo);
    aoMudar(numero(Math.max(partida + sinal * passo, passo), casas));
  };
  return (
    <div className="campo">
      <label htmlFor={id}>{rotulo}</label>
      <div className="controle">
        <button type="button" className="botao-icone" onClick={() => ajustar(-1)} aria-label={`Diminuir ${rotulo.toLowerCase()}`}>
          <Icone nome="menos" />
        </button>
        <div className="entrada">
          <input
            id={id} inputMode="decimal" autoComplete="off" value={valor} placeholder={exemplo}
            style={{ width: `${larguraDoTexto(valor || exemplo)}em` }}
            aria-describedby={`${id}-unidade`} onChange={(e) => aoMudar(e.target.value)}
          />
          <span id={`${id}-unidade`}>{unidade}</span>
        </div>
        <button type="button" className="botao-icone" onClick={() => ajustar(1)} aria-label={`Aumentar ${rotulo.toLowerCase()}`}>
          <Icone nome="mais" />
        </button>
      </div>
    </div>
  );
}

/** Quem digita a altura em centímetros (175) é entendido como metros (1,75). */
const alturaEmMetros = (texto) => {
  const valor = paraNumero(texto);
  return valor >= 100 && valor <= 250 ? valor / 100 : texto;
};

export function Medir({ historico, online }) {
  const ultima = historico.medidas[0];
  const [peso, setPeso] = useState(ultima ? numero(ultima.peso) : '');
  const [altura, setAltura] = useState(ultima ? numero(ultima.altura, 2) : '');
  const [erros, setErros] = useState([]);
  const [calculando, setCalculando] = useState(false);

  const enviar = async (evento) => {
    evento.preventDefault();
    setErros([]);
    setCalculando(true);
    const resposta = await calcular({ peso, altura: alturaEmMetros(altura) });
    setCalculando(false);
    if (resposta.erros) return setErros(resposta.erros);
    historico.adicionar(resposta.resultado);
    window.location.hash = 'resultado';
  };

  return (
    <form className="medir" onSubmit={enviar} noValidate>
      <h1>Nova medida</h1>
      <Campo id="peso" rotulo="Peso" unidade="kg" valor={peso} aoMudar={setPeso} passo={0.5} casas={1} exemplo="70,0" />
      <Campo id="altura" rotulo="Altura" unidade="m" valor={altura} aoMudar={setAltura} passo={0.01} casas={2} exemplo="1,70" />
      <div role="alert">
        {erros.length > 0 && <ul className="erros">{erros.map((erro) => <li key={erro}>{erro}</li>)}</ul>}
      </div>
      <button className="botao" disabled={calculando}>{calculando ? 'Calculando…' : 'Calcular IMC'}</button>
      <p className="nota-form">
        {online ? 'O cálculo é feito na API. ' : 'Sem internet: o cálculo será feito neste aparelho. '}
        O histórico fica salvo só aqui.
      </p>
    </form>
  );
}
