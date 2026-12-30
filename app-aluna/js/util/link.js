// Dados em link: objeto → JSON → base64url (sem "/", "+" nem "="), e o caminho de volta.
// Usado no relatório (aluna → professor, #r=) e na tarefa e no calendário (professor → aluna, #t= e #c=).
export function codificar(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodificar(txt) {
  try {
    const b64 = String(txt).replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
  } catch {
    return null;
  }
}
