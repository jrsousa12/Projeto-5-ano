// Varredura --consertar: tira das linhas de import os nomes que o arquivo nunca usa.
// Só mexe em "import { a, b } from '...'" de uma linha; o resto fica para conserto à mão.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function tirarImportacao(texto, nome) {
  const linha = new RegExp(`^import \\{([^}\\n]*)\\} from (['"][^'"]+['"]);\\n`, 'm');
  let feito = false;
  const novo = texto.replace(new RegExp(linha.source, 'gm'), (tudo, lista, de) => {
    if (feito) return tudo;
    const nomes = lista.split(',').map((x) => x.trim()).filter(Boolean);
    const resto = nomes.filter((n) => n.split(/\s+as\s+/).pop() !== nome);
    if (resto.length === nomes.length) return tudo;
    feito = true;
    return resto.length ? `import { ${resto.join(', ')} } from ${de};\n` : '';
  });
  return { texto: novo, feito };
}

// achados do grupo 'Importações sem uso' → conserta e devolve quantos nomes tirou.
export function consertarImportacoes(raiz, achados) {
  let total = 0;
  for (const a of achados.filter((x) => x.grupo === 'Importações sem uso')) {
    const caminho = join(raiz, a.arquivo);
    let texto = readFileSync(caminho, 'utf8');
    for (const nome of a.msg.split(', ')) {
      const r = tirarImportacao(texto, nome);
      if (r.feito) { texto = r.texto; total++; }
    }
    writeFileSync(caminho, texto);
  }
  return total;
}
