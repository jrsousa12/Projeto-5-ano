// Perfil: guardar o progresso num arquivo e restaurar depois (celular novo, dados apagados).
import { hoje } from './util/datas.js';
import { toast } from './comum.js';
import { perguntar } from './dialogo.js';
import { criarBackup, lerBackup, nomeDoArquivo } from './motor/backup.js';

export const backupHtml = () => `<h2 class="titulo-secao">Guardar meu progresso</h2>
  <p class="nota">Salve um arquivo com suas estrelas e medalhas. Se trocar de celular ou limpar o navegador, é só restaurar.</p>
  <div class="acoes-backup"><button class="btn sec" type="button" data-backup="salvar">💾 Guardar em arquivo</button>
  <button class="btn sec" type="button" data-backup="abrir">📂 Restaurar de um arquivo</button>
  <input type="file" accept="application/json,.json" data-backup="arquivo" hidden></div>`;

export function ligarBackup(app, raiz) {
  const arquivo = raiz.querySelector('[data-backup="arquivo"]');
  raiz.querySelector('[data-backup="salvar"]').addEventListener('click', () => {
    const data = hoje();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([criarBackup(app.estado, data)], { type: 'application/json' }));
    a.download = nomeDoArquivo(data);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('💾 Progresso guardado! Procure o arquivo em "Downloads".');
  });
  raiz.querySelector('[data-backup="abrir"]').addEventListener('click', () => arquivo.click());
  arquivo.addEventListener('change', async () => {
    const f = arquivo.files[0];
    arquivo.value = '';
    if (!f) return;
    const estado = lerBackup(await f.text());
    if (!estado) { toast('Esse arquivo não é uma cópia do app Bora Estudar!. Escolha outro. 🦉'); return; }
    const ok = await perguntar({
      titulo: 'Restaurar este progresso?',
      texto: `Vai trocar o progresso deste aparelho pelo de ${estado.nome || 'o arquivo'}.`,
      sim: 'Restaurar', nao: 'Cancelar',
    });
    if (!ok) return;
    try { localStorage.setItem('clau-v1', JSON.stringify(estado)); } catch { toast('Não consegui gravar neste aparelho.'); return; }
    location.hash = '#inicio';
    location.reload();
  });
}
