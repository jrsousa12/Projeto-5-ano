// Tema claro / escuro / igual ao aparelho (Perfil → Tema). Liga <html data-tema="...">; cores em css/tema-escuro.css.
export const TEMAS = [['claro', '☀️ Claro'], ['escuro', '🌙 Escuro'], ['auto', '📱 Igual ao aparelho']];

const escuroNoAparelho = () => typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;

// Qual tema vale de fato ('claro' ou 'escuro') para a escolha da aluna.
export function temaEfetivo(escolha, aparelhoEscuro = escuroNoAparelho()) {
  if (escolha === 'escuro') return 'escuro';
  if (escolha === 'auto') return aparelhoEscuro ? 'escuro' : 'claro';
  return 'claro';
}

let escolhaAtual = 'claro';
let ouvindo = false;

export function aplicarTema(escolha = 'claro') {
  escolhaAtual = escolha;
  const tema = temaEfetivo(escolha);
  document.documentElement.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'escuro' ? '#161a29' : '#3d4f8a');
  if (!ouvindo && typeof matchMedia === 'function') {
    ouvindo = true; // "Igual ao aparelho": acompanha a troca do celular sem recarregar
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => aplicarTema(escolhaAtual));
  }
}
