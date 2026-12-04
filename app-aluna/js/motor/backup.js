// Cópia de segurança do progresso: monta e confere o arquivo (sem tocar no navegador).
export function criarBackup(estado, data) {
  return JSON.stringify({ clau: 1, data, estado });
}

// Devolve o estado guardado, ou null se o arquivo não for uma cópia válida do app.
export function lerBackup(texto) {
  try {
    const o = JSON.parse(texto);
    const e = o && o.clau === 1 ? o.estado : null;
    const objeto = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
    if (!objeto(e) || typeof e.nome !== 'string' || !objeto(e.assuntos) || !objeto(e.ajustes)) return null;
    return e;
  } catch { return null; }
}

export const nomeDoArquivo = (data) => `clau-progresso-${data}.json`;
