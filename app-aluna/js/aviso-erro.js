// Se o app travar (erro que ninguém tratou), mostra um aviso amigo com "Recomeçar" em vez de uma tela parada.
// Sem CSS nem outros módulos: funciona mesmo se o resto não carregou. Veio do Ler e Brincar (30/12).
const SEM_IMPORTANCIA = /ResizeObserver|Script error\.?$|Load failed|Failed to fetch|NetworkError/i;

export function avisarErro(motivo) {
  const texto = String(motivo?.message || motivo || '');
  if (SEM_IMPORTANCIA.test(texto) || document.getElementById('aviso-erro')) return false;
  const caixa = document.createElement('div');
  caixa.id = 'aviso-erro';
  caixa.setAttribute('role', 'alertdialog');
  caixa.setAttribute('aria-label', 'Algo deu errado');
  caixa.style.cssText = 'position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.55)';
  caixa.innerHTML = `<div style="max-width:340px;background:#fff;color:#2a2a3a;border-radius:20px;padding:22px;text-align:center">
    <div style="font-size:52px;line-height:1.2">🙈</div><h2 style="margin:6px 0;color:#2c3b6e">Ops! Algo deu errado</h2>
    <p style="margin:0 0 14px">Não se preocupe: suas estrelas estão guardadas.</p>
    <button type="button" style="font:inherit;font-weight:800;padding:12px 26px;border:0;border-radius:14px;background:#2c3b6e;color:#fff;cursor:pointer">Recomeçar</button>
    <p style="margin:12px 0 0;font-size:11px;color:#6b6b80;word-break:break-word"></p></div>`;
  caixa.querySelector('p:last-child').textContent = texto.slice(0, 200);
  caixa.querySelector('button').addEventListener('click', () => location.reload());
  document.body.append(caixa);
  return true;
}

export function ligarAvisoErro() {
  window.addEventListener('error', (e) => { if (e.error) avisarErro(e.error); });
  // Promessa sem tratamento: só erro de programa (cancelar um compartilhamento, por exemplo, não é erro).
  window.addEventListener('unhandledrejection', (e) => { if (e.reason instanceof TypeError || e.reason instanceof ReferenceError) avisarErro(e.reason); });
}
