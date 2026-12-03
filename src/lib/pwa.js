import { useEffect, useState, useSyncExternalStore } from 'react';

/* ---------- Instalação ---------- */

// O navegador dispara este evento uma vez, às vezes antes de o React montar.
// Por isso ele é capturado aqui, no carregamento do módulo.
let convite = null;
let instaladoAgora = false;
const ouvintes = new Set();
const avisar = () => ouvintes.forEach((f) => f());

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (evento) => {
    evento.preventDefault();
    convite = evento;
    avisar();
  });
  window.addEventListener('appinstalled', () => {
    convite = null;
    instaladoAgora = true;
    avisar();
  });
}

const assinar = (f) => {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
};

export const abertoComoApp = () =>
  window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function detectarPlataforma() {
  const ua = navigator.userAgent;
  // O iPad se identifica como Mac; a tela de toque desfaz a ambiguidade.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) return 'safari-mac';
  return 'outro';
}

export function useInstalacao() {
  const evento = useSyncExternalStore(assinar, () => convite);
  const instalado = useSyncExternalStore(assinar, () => instaladoAgora) || abertoComoApp();

  const instalar = async () => {
    if (!evento) return;
    await evento.prompt();
    await evento.userChoice;
    convite = null; // o convite só pode ser usado uma vez
    avisar();
  };

  return { instalado, instalar, podePerguntar: Boolean(evento), plataforma: detectarPlataforma() };
}

/* ---------- Conexão ---------- */

const assinarRede = (f) => {
  window.addEventListener('online', f);
  window.addEventListener('offline', f);
  return () => {
    window.removeEventListener('online', f);
    window.removeEventListener('offline', f);
  };
};

export const useConexao = () => useSyncExternalStore(assinarRede, () => navigator.onLine);

/* ---------- Service worker ---------- */

export function registrarServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((erro) => console.error('Service worker:', erro));
  });
}

/** Lê do próprio navegador o estado do service worker e do cache. */
export function useEstadoDoCache() {
  const [estado, setEstado] = useState({ ativo: false, arquivos: 0 });

  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('caches' in window)) return undefined;
    let vivo = true;
    const ler = async () => {
      const nomes = (await caches.keys()).filter((n) => n.startsWith('faixa-'));
      const totais = await Promise.all(nomes.map(async (n) => (await (await caches.open(n)).keys()).length));
      if (vivo) {
        setEstado({
          ativo: Boolean(navigator.serviceWorker.controller),
          arquivos: totais.reduce((a, b) => a + b, 0),
        });
      }
    };
    ler();
    navigator.serviceWorker.addEventListener('controllerchange', ler);
    return () => {
      vivo = false;
      navigator.serviceWorker.removeEventListener('controllerchange', ler);
    };
  }, []);

  return estado;
}
