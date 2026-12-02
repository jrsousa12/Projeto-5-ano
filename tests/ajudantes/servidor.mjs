// Servidor local simples para os testes de navegador (serve a raiz do projeto).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(fileURLToPath(import.meta.url), '..', '..', '..');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };

export function iniciarServidor(porta = 0) {
  const srv = createServer(async (req, res) => {
    let caminho = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (caminho.endsWith('/')) caminho += 'index.html';
    try {
      const dados = await readFile(join(RAIZ, caminho));
      res.writeHead(200, { 'Content-Type': TIPOS[extname(caminho)] || 'application/octet-stream' });
      res.end(dados);
    } catch {
      res.writeHead(404); res.end('não encontrado');
    }
  });
  return new Promise((ok) => srv.listen(porta, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}`, fechar: () => srv.close() })));
}
