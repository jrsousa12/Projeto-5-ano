// PIN do painel: criado pelo professor no 1º acesso. Fica só o resumo (hash SHA-256 com sal), só neste aparelho.
// O número nunca é gravado em arquivo do projeto. Sessão aberta = até fechar a aba.
const SESSAO = 'clau-painel-ok';

async function resumo(texto) {
  if (globalThis.crypto?.subtle) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261; // reserva (página sem HTTPS): FNV-1a
  for (const c of texto) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return `f${(h >>> 0).toString(16)}`;
}

export const pinValido = (pin) => /^\d{4,8}$/.test(pin);

export async function criarPin(d, pin) {
  const sal = [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, '0')).join('');
  d.pin = { sal, hash: await resumo(sal + pin) };
}

export async function conferirPin(d, pin) {
  return Boolean(d.pin) && d.pin.hash === await resumo(d.pin.sal + pin);
}

export const sessaoAberta = () => sessionStorage.getItem(SESSAO) === '1';
export const abrirSessao = () => sessionStorage.setItem(SESSAO, '1');
export const fecharSessao = () => sessionStorage.removeItem(SESSAO);
