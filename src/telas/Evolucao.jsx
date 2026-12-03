import { useState } from 'react';
import { GraficoImc } from '../componentes/GraficoImc.jsx';
import { Icone } from '../componentes/Icone.jsx';
import { dataLonga, faixaDe, numero } from '../lib/faixas.js';

export function Evolucao({ historico }) {
  const { medidas, remover, restaurar } = historico;
  const [antesDeRemover, setAntesDeRemover] = useState(null);

  const apagar = (id) => {
    setAntesDeRemover(medidas);
    remover(id);
  };
  const desfazer = () => {
    restaurar(antesDeRemover);
    setAntesDeRemover(null);
  };

  return (
    <>
      <h1>Evolução</h1>
      {medidas.length === 0 && (
        <div className="vazio">
          <p>Suas medidas aparecem aqui. Com duas ou mais, você vê o gráfico do IMC.</p>
          <a className="botao" href="#medir">Nova medida</a>
        </div>
      )}
      {medidas.length === 1 && <p className="dica">Faça mais uma medida para ver o gráfico.</p>}
      {medidas.length > 1 && <GraficoImc medidas={medidas} />}

      <div role="status">
        {antesDeRemover && (
          <p className="desfazer">Medida apagada. <button type="button" onClick={desfazer}>Desfazer</button></p>
        )}
      </div>

      {medidas.length > 0 && (
        <>
          <h2>Medidas</h2>
          <ul className="lista">
            {medidas.map((m) => (
              <li key={m.id}>
                <i style={{ background: faixaDe(m.classificacao).cor }} />
                <div>
                  <strong>{numero(m.imc, 2)} <span>{m.classificacao}</span></strong>
                  <small>{dataLonga(m.data)}, {numero(m.peso)} kg{m.origem === 'aparelho' && ', offline'}</small>
                </div>
                <button type="button" className="botao-icone" onClick={() => apagar(m.id)} aria-label={`Apagar medida de ${dataLonga(m.data)}`}>
                  <Icone nome="lixeira" tamanho={20} />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
