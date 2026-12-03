import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { POST } from './api/imc.js';

/** Serve /api/imc no ambiente local com a mesma função que roda na Vercel. */
function apiLocal() {
  const usar = (server) => {
    server.middlewares.use('/api/imc', async (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        return res.end();
      }
      const partes = [];
      for await (const parte of req) partes.push(parte);
      const resposta = await POST(
        new Request('http://localhost/api/imc', { method: 'POST', body: Buffer.concat(partes) }),
      );
      res.statusCode = resposta.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(await resposta.text());
    });
  };
  return { name: 'api-local', configureServer: usar, configurePreviewServer: usar };
}

/**
 * Depois do build, escreve em dist/sw.js a lista real de arquivos gerados e uma versão
 * derivada do conteúdo deles. Mudou um arquivo, muda a versão, e o cache antigo é descartado.
 */
function precacheDoServiceWorker() {
  let raiz;
  return {
    name: 'precache-service-worker',
    apply: 'build',
    configResolved: (config) => { raiz = join(config.root, config.build.outDir); },
    async closeBundle() {
      const itens = await readdir(raiz, { recursive: true, withFileTypes: true });
      const arquivos = itens
        .filter((i) => i.isFile() && i.name !== 'sw.js' && i.name !== '.DS_Store')
        .map((i) => join(i.parentPath, i.name))
        .sort();
      const hash = createHash('sha256');
      for (const arquivo of arquivos) hash.update(arquivo).update(await readFile(arquivo));
      const urls = arquivos.map((a) => `/${relative(raiz, a).split(sep).join('/')}`);

      const destino = join(raiz, 'sw.js');
      const sw = (await readFile(destino, 'utf8'))
        .replace("'__VERSAO__'", JSON.stringify(hash.digest('hex').slice(0, 10)))
        .replace('/* __ARQUIVOS__ */ []', JSON.stringify(urls));
      await writeFile(destino, sw);
    },
  };
}

export default defineConfig({ plugins: [react(), apiLocal(), precacheDoServiceWorker()] });
