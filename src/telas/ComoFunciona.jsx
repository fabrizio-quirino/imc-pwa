import { CardInstalacao } from '../componentes/CardInstalacao.jsx';
import { abertoComoApp, useEstadoDoCache } from '../lib/pwa.js';

export function ComoFunciona({ online }) {
  const { ativo, arquivos } = useEstadoDoCache();
  const estados = [
    ['Rede', online ? 'Conectado' : 'Sem internet'],
    ['Service worker', ativo ? 'Ativo' : 'Inativo'],
    ['Arquivos em cache', arquivos],
    ['Aberto como', abertoComoApp() ? 'App instalado' : 'Página no navegador'],
  ];

  return (
    <article className="sobre">
      <h1>Como este app funciona</h1>
      <p className="abertura">
        O Faixa é uma Progressive Web App (PWA): uma aplicação de página única que usa serviços do
        navegador para abrir sem internet e ser instalada como app.
      </p>

      <h2>Agora, neste aparelho</h2>
      <dl className="estados">
        {estados.map(([nome, valor]) => <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>)}
      </dl>
      <p className="dica">Para testar, ative o modo avião e recarregue. O app continua abrindo.</p>

      <h2>O que faz dele uma PWA</h2>
      <h3>Base de SPA</h3>
      <p>O navegador recebe uma página só. O React troca as telas sem recarregar e busca o cálculo em uma API, em JSON.</p>
      <h3>Service worker e cache</h3>
      <p>Um script fica entre o app e a rede. Ele guarda os arquivos na primeira visita e os entrega do cache nas seguintes.</p>
      <h3>Manifest</h3>
      <p>Um arquivo JSON informa nome, ícones e cores. Com ele, o sistema pode instalar o site como app.</p>

      <h2>O caminho do cálculo</h2>
      <p>
        Com internet, peso e altura vão para a API, que calcula e classifica. Sem internet, o app aplica a
        mesma regra no aparelho e marca a medida como offline.
      </p>

      <h2>Seus dados</h2>
      <p>
        O histórico fica no armazenamento deste navegador e não vai para nenhum banco de dados. Se você
        limpar os dados do site, ele é apagado.
      </p>
      <CardInstalacao fixo />
    </article>
  );
}
