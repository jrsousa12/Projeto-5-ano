// Lê a resposta do Gemini: acha todos os objetos JSON (com ou sem ```json, um ou vários
// assuntos colados juntos), conserta erros de digitação conhecidos e devolve os assuntos.

// Erros de digitação que o Gemini repete. Cada conserto fica anotado em `correcoes`.
function consertarTexto(txt, correcoes = []) {
  const anota = (msg) => correcoes.push(msg);
  return txt
    .replace(/"(nivel|resposta)\s+(\d|true|false)\s*,/g, (_, c, v) => { anota(`"${c} ${v}," → "${c}": ${v},`); return `"${c}": ${v},`; })
    .replace(/"nivel"\s*:\s*"([123])"/g, (_, v) => { anota(`"nivel": "${v}" → ${v}`); return `"nivel": ${v}`; })
    .replace(/"resposta"\s*:\s*"(true|false)"/g, (_, v) => { anota(`"resposta": "${v}" → ${v}`); return `"resposta": ${v}`; });
}

// Recorta os objetos JSON de primeiro nível do texto (respeita aspas e chaves dentro de textos).
function recortarObjetos(txt) {
  const objetos = [];
  let prof = 0; let ini = -1; let emTexto = false; let escape = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (emTexto) {
      if (escape) escape = false;
      else if (c === '\\') escape = true;
      else if (c === '"') emTexto = false;
      continue;
    }
    if (c === '"' && prof > 0) emTexto = true;
    else if (c === '{') { if (prof === 0) ini = i; prof++; }
    else if (c === '}' && prof > 0) { prof--; if (prof === 0) objetos.push(txt.slice(ini, i + 1)); }
  }
  return { objetos, cortado: prof > 0 };
}

// Tenta ler um objeto; na 2ª tentativa troca aspas curvas e tira vírgulas antes de ] ou }.
function ler(trecho, correcoes) {
  try { return JSON.parse(trecho); } catch { /* tenta consertar */ }
  const t = trecho.replace(/[“”]/g, '"').replace(/,(\s*[}\]])/g, '$1');
  const dados = JSON.parse(t);
  correcoes.push('aspas curvas ou vírgula sobrando antes de ] ou }');
  return dados;
}

// `serve` diz que objeto é um assunto (o reforço usa "porques" no lugar de "questoes").
// Resultado: { assuntos: [objeto...], falhas: [texto...], cortado, correcoes }
export function lerResposta(txt, serve = (a) => Array.isArray(a.questoes)) {
  const correcoes = [];
  const { objetos, cortado } = recortarObjetos(consertarTexto(txt, correcoes));
  const assuntos = [];
  const falhas = [];
  objetos.forEach((o, i) => {
    try {
      const dados = ler(o, correcoes);
      if (serve(dados)) assuntos.push(dados);
      // "Envelope" do Gemini: { "assuntos": [ {assunto}, {assunto} ] } → abre e lê cada um.
      else if (Array.isArray(dados.assuntos)) {
        const dentro = dados.assuntos.filter((a) => a && serve(a));
        if (dentro.length) correcoes.push(`envelope "assuntos" aberto (${dentro.length} assunto(s))`);
        assuntos.push(...dentro);
      }
    } catch (err) {
      const id = o.match(/"id"\s*:\s*"([^"]+)"/)?.[1] || `bloco ${i + 1}`;
      falhas.push(`${id}: JSON inválido (${err.message.split('\n')[0]})`);
    }
  });
  return { assuntos, falhas, cortado, correcoes };
}
