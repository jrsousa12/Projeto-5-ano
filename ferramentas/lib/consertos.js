// Consertos automáticos de um assunto vindo do Gemini, para os erros que ele repete.
// `correcoes`: o que foi consertado com segurança. `pendencias`: o que o Claude ou o dono
// deve olhar (conserto genérico ou impossível de fazer sozinho).

const chave = (x) => String(x).trim().toLowerCase();
const doisDigitos = (n) => String(n).padStart(2, '0');

export function consertarAssunto(a, correcoes = [], pendencias = []) {
  a.revisada = false;
  // O título do cartão já sai em destaque: os ** apareceriam na tela.
  const marcados = (a.cartoes || []).filter((c) => String(c.titulo).includes('**'));
  marcados.forEach((c) => { c.titulo = c.titulo.replaceAll('**', ''); });
  if (marcados.length) correcoes.push(`${marcados.length} título(s) de cartão com ** (tirei)`);
  (a.questoes || []).forEach((q, i) => {
    // ids das questões sempre com o id do assunto (q01, q02…).
    if (!String(q.id || '').startsWith(`${a.id}-q`)) {
      const novo = `${a.id}-q${doisDigitos(i + 1)}`;
      correcoes.push(`${q.id || `questão ${i + 1}`} → ${novo}`);
      q.id = novo;
    }
    const n = q.id;

    if (q.tipo === 'lacuna') {
      const espacos = (String(q.enunciado || '').match(/_{2,}/g) || []).length;
      if (espacos > 1) { q.tipo = 'multipla'; correcoes.push(`${n}: lacuna com ${espacos} espaços virou múltipla escolha`); }
    }

    if ((q.tipo === 'multipla' || q.tipo === 'lacuna') && Array.isArray(q.alternativas) && Array.isArray(q.porque)) {
      const erradas = q.alternativas.length - 1;
      if (q.porque.length === q.alternativas.length) { // Gemini explica também a certa (1ª): tirar a 1ª, não a última
        q.porque = q.porque.slice(1); correcoes.push(`${n}: "porque" explicava a certa também (tirei a 1ª frase)`);
      }
      if (q.porque.length > erradas) { q.porque = q.porque.slice(0, erradas); correcoes.push(`${n}: "porque" com frases a mais (cortei)`); }
      if (q.porque.length < erradas) {
        while (q.porque.length < erradas) q.porque.push('Essa não é a resposta certa: releia a explicação.');
        pendencias.push(`${n}: faltava frase em "porque"; pus uma frase genérica (melhor reescrever)`);
      }
    }

    if (q.tipo === 'ligar' && Array.isArray(q.pares)) {
      const esq = new Set(); const dir = new Set();
      const unicos = q.pares.filter(([e, d]) => {
        if (esq.has(chave(e)) || dir.has(chave(d))) return false;
        esq.add(chave(e)); dir.add(chave(d)); return true;
      });
      if (unicos.length < q.pares.length && unicos.length >= 3) {
        correcoes.push(`${n}: ligar com item repetido; tirei ${q.pares.length - unicos.length} par(es)`);
        q.pares = unicos;
      } else if (unicos.length < 3) {
        pendencias.push(`${n}: ligar precisa de 3 a 5 pares sem repetir (tem ${unicos.length} únicos): escrever par novo`);
      }
    }

    if (q.tipo === 'ordenar' && Array.isArray(q.itens) && q.itens.length < 3) {
      pendencias.push(`${n}: ordenar com ${q.itens.length} itens (mínimo 3): escrever item novo`);
    }
  });
  return a;
}
