const TRACOS = {
  arco: <path d="M4 17a8.5 8.5 0 1 1 16 0M12 14l3.5-4" />,
  mais: <path d="M12 5v14M5 12h14" />,
  menos: <path d="M5 12h14" />,
  evolucao: <path d="M4 17l5-6 4 3 7-8M15.5 6H20v4.5" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  lixeira: <path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7" />,
  compartilhar: <path d="M12 14.5V3.5M8 7l4-3.5L16 7M7 11H5.5v9.5h13V11H17" />,
  adicionar: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8.5v7M8.5 12h7" /></>,
  instalar: <path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 20h14" />,
};

export function Icone({ nome, tamanho = 24 }) {
  return (
    <svg
      className="icone" width={tamanho} height={tamanho} viewBox="0 0 24 24" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
    >
      {TRACOS[nome]}
    </svg>
  );
}
