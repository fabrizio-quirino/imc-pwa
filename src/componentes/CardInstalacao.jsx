import { useState } from 'react';
import { useInstalacao } from '../lib/pwa.js';
import { Icone } from './Icone.jsx';

const CHAVE = 'faixa:card-instalacao-fechado';
const foiFechado = () => {
  try { return localStorage.getItem(CHAVE) === '1'; } catch { return false; }
};

const PASSOS = {
  ios: [
    ['compartilhar', 'Toque em Compartilhar no Safari. Em versões recentes, ele fica no menu de três pontos.'],
    ['adicionar', 'Escolha “Adicionar à Tela de Início”.'],
  ],
  'safari-mac': [
    ['compartilhar', 'Clique em Compartilhar na barra do Safari.'],
    ['adicionar', 'Escolha “Adicionar ao Dock”.'],
  ],
  outro: [['instalar', 'Abra o menu do navegador e procure “Instalar app” ou “Adicionar à tela inicial”.']],
};

/** `fixo` mantém o card visível mesmo depois de dispensado (tela Sobre). */
export function CardInstalacao({ fixo = false }) {
  const { instalado, instalar, podePerguntar, plataforma } = useInstalacao();
  const [fechado, setFechado] = useState(foiFechado);

  if (instalado || (fechado && !fixo)) return null;

  const fechar = () => {
    setFechado(true);
    try { localStorage.setItem(CHAVE, '1'); } catch { /* sem armazenamento, volta na próxima visita */ }
  };

  return (
    <section className="instalacao" aria-labelledby="titulo-instalacao">
      <img src="/icone-192.png" alt="" width="52" height="52" />
      <div>
        <h2 id="titulo-instalacao">Instale o Faixa</h2>
        <p>Abra pela tela inicial, em tela cheia e mesmo sem internet.</p>
      </div>
      {!fixo && (
        <button type="button" className="botao-icone" onClick={fechar} aria-label="Dispensar card de instalação">
          <Icone nome="fechar" tamanho={18} />
        </button>
      )}
      {podePerguntar ? (
        <button type="button" className="botao" onClick={instalar}>Instalar app</button>
      ) : (
        <ol>
          {PASSOS[plataforma].map(([icone, texto]) => (
            <li key={texto}><Icone nome={icone} tamanho={20} /><span>{texto}</span></li>
          ))}
        </ol>
      )}
    </section>
  );
}
