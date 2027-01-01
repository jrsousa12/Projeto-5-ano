// Botão "Enviar meu relatório ao professor": monta o link do painel (#r=...) e abre o WhatsApp
// (ou o menu de compartilhar do aparelho). Nada sai do aparelho sem a aluna tocar no botão.
import { montarRelatorio } from './motor/relatorio.js';
import { codificar } from './util/link.js';
import { hoje } from './util/datas.js';
import { toast } from './comum.js';

export function linkRelatorio(estado) {
  const url = new URL('../painel-professor/', location.href);
  url.hash = `r=${codificar(montarRelatorio(estado, hoje()))}`;
  return url.href;
}

export const botaoRelatorio = () => `<div class="enviar-relatorio">
  <button class="btn grande" type="button" data-relatorio="whats">📤 Enviar meu relatório ao professor</button>
  <button class="btn sec" type="button" data-relatorio="copiar">📋 Copiar o link</button></div>`;

export function ligarRelatorio(app, raiz) {
  raiz.querySelectorAll('[data-relatorio]').forEach((b) => b.addEventListener('click', async () => {
    const link = linkRelatorio(app.estado);
    const texto = `🦉 Relatório de estudos da ${app.estado.nome} (Bora Estudar!):`;
    if (b.dataset.relatorio === 'copiar') {
      try { await navigator.clipboard.writeText(link); toast('Link copiado! Cole no WhatsApp do professor. 📋'); } catch { prompt('Copie o link:', link); }
      return;
    }
    if (navigator.share) {
      try { await navigator.share({ title: 'Relatório do Bora Estudar!', text: texto, url: link }); return; } catch (e) { if (e?.name === 'AbortError') return; }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${texto}\n${link}`)}`, '_blank', 'noopener');
  }));
}
