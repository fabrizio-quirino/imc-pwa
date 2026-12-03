import { useCallback, useState } from 'react';

const CHAVE = 'faixa:medidas';

function ler() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

/** Histórico guardado no localStorage, da medida mais recente para a mais antiga. */
export function useMedidas() {
  const [medidas, setMedidas] = useState(ler);
  const [salvo, setSalvo] = useState(true);

  const gravar = useCallback((lista) => {
    setMedidas(lista);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(lista));
      setSalvo(true);
    } catch {
      setSalvo(false); // navegação privada ou armazenamento cheio
    }
  }, []);

  const adicionar = (resultado) =>
    gravar([{ id: crypto.randomUUID(), data: new Date().toISOString(), ...resultado }, ...medidas]);
  const remover = (id) => gravar(medidas.filter((m) => m.id !== id));

  return { medidas, salvo, adicionar, remover, restaurar: gravar };
}
