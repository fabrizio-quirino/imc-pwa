import { Icone } from './Icone.jsx';

const ITENS = [
  { tela: 'resultado', rotulo: 'Resultado', icone: 'arco' },
  { tela: 'medir', rotulo: 'Medir', icone: 'mais' },
  { tela: 'evolucao', rotulo: 'Evolução', icone: 'evolucao' },
  { tela: 'como-funciona', rotulo: 'Sobre', icone: 'info' },
];

export function Navegacao({ tela }) {
  return (
    <nav className="navegacao" aria-label="Principal">
      {ITENS.map((item) => (
        <a key={item.tela} href={`#${item.tela}`} aria-current={tela === item.tela ? 'page' : undefined}>
          <Icone nome={item.icone} tamanho={22} />
          <span>{item.rotulo}</span>
        </a>
      ))}
    </nav>
  );
}
