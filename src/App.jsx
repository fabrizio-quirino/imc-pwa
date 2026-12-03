import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Navegacao } from './componentes/Navegacao.jsx';
import { useMedidas } from './lib/medidas.js';
import { useConexao } from './lib/pwa.js';
import { ComoFunciona } from './telas/ComoFunciona.jsx';
import { Evolucao } from './telas/Evolucao.jsx';
import { Medir } from './telas/Medir.jsx';
import { Resultado } from './telas/Resultado.jsx';

const TELAS = { resultado: Resultado, medir: Medir, evolucao: Evolucao, 'como-funciona': ComoFunciona };

// A tela atual fica no hash da URL: o botão "voltar" funciona sem biblioteca de rotas.
const assinarHash = (f) => {
  window.addEventListener('hashchange', f);
  return () => window.removeEventListener('hashchange', f);
};
const telaAtual = () => {
  const nome = window.location.hash.slice(1);
  return Object.hasOwn(TELAS, nome) ? nome : 'resultado';
};

export function App() {
  const tela = useSyncExternalStore(assinarHash, telaAtual);
  const historico = useMedidas();
  const online = useConexao();
  const principal = useRef(null);
  const primeira = useRef(true);
  const Tela = TELAS[tela];

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.scrollTo(0, 0);
    principal.current?.focus({ preventScroll: true });
  }, [tela]);

  return (
    <div className="app">
      <p className="aviso-rede" role="status" hidden={online}>
        {online ? '' : 'Sem internet. O app continua funcionando.'}
      </p>
      <main ref={principal} tabIndex={-1}>
        {!historico.salvo && (
          <p className="alerta">Este navegador não permitiu salvar. O histórico some ao fechar a página.</p>
        )}
        <Tela historico={historico} online={online} />
      </main>
      <Navegacao tela={tela} />
    </div>
  );
}
