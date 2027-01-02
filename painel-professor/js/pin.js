// PIN antigo do painel (até 01/2027 era a entrada; hoje é e-mail e senha, em acesso.js).
// Só serve para provar, uma última vez, de quem são os dados guardados neste aparelho. Fica o resumo (SHA-256 com sal).
async function resumo(texto) {
  if (globalThis.crypto?.subtle) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261; // reserva (página sem HTTPS): FNV-1a
  for (const c of texto) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return `f${(h >>> 0).toString(16)}`;
}

export async function conferirPin(d, pin) {
  return Boolean(d?.pin) && d.pin.hash === await resumo(d.pin.sal + pin);
}
