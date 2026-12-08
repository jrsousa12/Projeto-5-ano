/* Quiz: sorteio, progresso salvo, cartões das questões, painel de desempenho e resultado. */
const L='abcd';
const NOME_CURTO={1:'Instrucional',2:'Modos e tempos',3:'Formas nominais'};
const TIPO={m:'Múltipla escolha',vf:'Verdadeiro ou falso',lig:'Ligar'};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let resp,ordem,filtro=0,lista,pos;
const CH='quiz2';
function salva(){guarda.set(CH,JSON.stringify({n:Q.length,resp,ordem}))}
function carrega(){
  try{const d=JSON.parse(guarda.get(CH));
    if(d&&d.n===Q.length&&Array.isArray(d.resp)&&d.resp.length===Q.length&&d.resp.every(r=>r===null||typeof r==='object')&&Array.isArray(d.ordem)&&d.ordem.every((o,i)=>Array.isArray(o)&&o.length===Q[i].o.length)){resp=d.resp;ordem=d.ordem;return true}
  }catch(e){}
  return false;
}
function novoQuiz(zerar){
  if(zerar||!carrega()){resp=Q.map(()=>null);ordem=Q.map(q=>q.t==='vf'?q.o.map((_,k)=>k):shuffle(q.o.map((_,k)=>k)))}
  aplicaFiltro(0);salva();
}
function aplicaFiltro(s){
  filtro=s;
  document.querySelectorAll('#chipsQuiz button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.s===s));
  lista=Q.map((q,i)=>i).filter(i=>!s||Q[i].s===s);
  pos=Math.max(0,lista.findIndex(i=>resp[i]===null));
  desenha();
}
chips('#chipsQuiz',aplicaFiltro);

/* Opções da questão, de acordo com o tipo */
function opcoes(i,q,r){
  if(q.t==='lig'){
    let h='<div class="lig">'+q.it.map((it,j)=>{
      const e=r?r.esc[j]:'',cl=r?(e===it[1]?'certa':'errada'):'';
      return '<div class="linha '+cl+'"><span>'+(cl==='certa'?'✓ ':cl==='errada'?'✗ ':'')+it[0]+(cl==='errada'?'<small>Certo: '+q.o[it[1]]+'</small>':'')+'</span><select data-j="'+j+'" aria-label="Escolha para o item '+(j+1)+'"'+(r?' disabled':'')+'><option value="">Escolha…</option>'+
        ordem[i].map(k=>'<option value="'+k+'"'+(e===k?' selected':'')+'>'+q.o[k]+'</option>').join('')+'</select></div>';
    }).join('')+'</div>';
    if(!r)h+='<p class="aviso" id="avLig" role="alert"></p><button class="btn" id="conferir">Conferir</button>';
    return h;
  }
  const vf=q.t==='vf';
  return '<div class="ops'+(vf?' vf':'')+'">'+ordem[i].map((k,j)=>{
    let cl='',m='';
    if(r!==null){if(k===q.c){cl='certa';m='✓'}else if(r.esc===k){cl='errada';m='✗'}}
    return '<button data-k="'+k+'" class="'+cl+'"'+(r!==null?' disabled':'')+'>'+(vf?'':'<span class="l" aria-hidden="true">'+L[j].toUpperCase()+'</span>')+'<span class="t">'+q.o[k]+'</span>'+(m&&!vf?'<span class="m" aria-label="'+(m==='✓'?'resposta certa':'sua resposta')+'">'+m+'</span>':'')+(m&&vf?'<span class="m" aria-hidden="true">'+m+'</span>':'')+'</button>';
  }).join('')+'</div>';
}

/* Painel de desempenho (resumo, anel e barras por assunto) */
function painel(){
  const tot=resp.filter(r=>r!==null).length,ac=resp.filter(r=>r&&r.ok).length,pct=tot?Math.round(ac/tot*100):0;
  const linhas=[1,2,3].map(s=>{
    const idx=Q.map((q,i)=>i).filter(i=>Q[i].s===s),f=idx.filter(i=>resp[i]!==null).length,a=idx.filter(i=>resp[i]&&resp[i].ok).length;
    return '<div class="sec" role="img" aria-label="'+SEC[s]+': '+a+' certas em '+f+' respondidas, de '+idx.length+' questões"><span>'+NOME_CURTO[s]+'</span>'+
      '<span class="tr"><i style="width:'+a/idx.length*100+'%;background:'+COR[s]+'"></i><i style="width:'+(f-a)/idx.length*100+'%;background:var(--erro)"></i></span>'+
      '<span>'+(f?a+'/'+f:'–')+'</span></div>';
  }).join('');
  $('#sumPainel').innerHTML='Desempenho <b>'+(tot?pct+'%':'–')+'</b><span>'+tot+'/'+Q.length+'</span>';
  $('#painel').innerHTML='<div class="anel" style="--p:'+pct+'" role="img" aria-label="Aproveitamento: '+(tot?pct+'%':'sem respostas ainda')+'"><b>'+(tot?pct+'%':'–')+'</b><span>de acertos</span></div>'+
    '<div class="nums"><div><b>'+tot+'/'+Q.length+'</b><span>respondidas</span></div><div><b>'+ac+'</b><span>certas</span></div><div><b>'+(tot-ac)+'</b><span>erradas</span></div></div>'+linhas;
}

function desenha(foco){
  painel();
  const feitas=lista.filter(i=>resp[i]!==null).length;
  $('#barra').style.width=(feitas/lista.length*100)+'%';
  $('#progTxt').textContent=feitas+'/'+lista.length;
  $('#pontos').innerHTML=lista.map((i,k)=>'<button data-k="'+k+'" class="'+(k===pos?'at ':'')+(resp[i]===null?'':resp[i].ok?'ok':'no')+'" aria-label="Questão '+(k+1)+(resp[i]===null?'':resp[i].ok?' (certa)':' (errada)')+'"'+(k===pos?' aria-current="true"':'')+'>'+(k+1)+'</button>').join('');
  if(pos>=lista.length){return resultado()}
  const i=lista[pos],q=Q[i],r=resp[i];
  let h='<article class="cartao q" style="--c:'+COR[q.s]+'"><div class="q-topo"><span class="tag assunto">'+NOME_CURTO[q.s]+'</span><span class="tag">'+TIPO[q.t||'m']+'</span>'+(q.g?'<span class="tag">'+q.g+'</span>':'')+'<span class="num">Questão '+(pos+1)+' de '+lista.length+'</span></div><p class="enun" tabindex="-1">'+q.p+'</p>'+opcoes(i,q,r);
  if(r!==null){h+='<div class="fb '+(r.ok?'ok':'no')+'">'+coruja+'<div>'+(r.ok?'<b class="sim">Isso aí!</b> ':'<b class="nao">Quase!</b> ')+q.f+(r.ok?'':'<br><button class="btn sec peq" data-rev="'+q.s+'">📖 Ver no resumo</button>')+'</div></div>'}
  h+='<div class="nav"><button class="btn sec" id="ant"'+(pos===0?' disabled':'')+'>← Anterior</button><button class="btn" id="prox"'+(r===null?' disabled':'')+'>'+(pos===lista.length-1?'Ver resultado':'Próxima →')+'</button></div></article>';
  $('#palco').innerHTML=h;
  const alvo=foco==='prox'?$('#prox'):foco==='enun'?$('.q .enun'):null;
  if(alvo)alvo.focus({preventScroll:true});
}
function anuncia(i){$('#anuncio').textContent=(resp[i].ok?'Correto. ':'Incorreto. ')+Q[i].f.replace(/<[^>]+>/g,'')}
$('#palco').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='ant'){pos--;return desenha('enun')}
  if(b.id==='prox'){pos++;return desenha('enun')}
  if(b.id==='refazer'){novoQuiz(true);return}
  if(b.dataset.rev){abrirAba('resumo');mostraResumo(+b.dataset.rev);window.scrollTo({top:0,behavior:'smooth'});return}
  if(b.id==='conferir'){
    const sel=[...document.querySelectorAll('#palco select')],i=lista[pos],q=Q[i];
    if(sel.some(s=>!s.value)){$('#avLig').textContent='Escolha uma opção em cada linha.';return}
    const esc=sel.map(s=>+s.value);
    resp[i]={ok:esc.every((k,j)=>k===q.it[j][1]),esc};salva();desenha('prox');anuncia(i);return;
  }
  if(b.dataset.k!==undefined&&!b.disabled){
    const i=lista[pos],k=+b.dataset.k;
    resp[i]={ok:k===Q[i].c,esc:k};salva();desenha('prox');anuncia(i);
  }
});
$('#pontos').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pos=+b.dataset.k;desenha('enun');window.scrollTo({top:0,behavior:'smooth'})}});

function resultado(){
  const tot=lista.length,ac=lista.filter(i=>resp[i]&&resp[i].ok).length,pend=lista.filter(i=>resp[i]===null).length;
  const pct=ac/tot,nome=primeiroNome();
  const msg=pend?'Ainda faltam '+pend+' questão(ões). Toque nos números do mapa para voltar.':pct===1?'Perfeito'+(nome?', '+esc(nome):'')+'! Você está pronto(a) para a avaliação! 🎉':pct>=.7?'Muito bem'+(nome?', '+esc(nome):'')+'! Revise os assuntos em vermelho.':'Vamos juntos? Revise os resumos marcados e tente de novo.';
  const secs=[1,2,3].filter(s=>!filtro||s===filtro);
  $('#palco').innerHTML='<article class="cartao res" style="--c:var(--s3)">'+coruja+'<p class="nota">'+ac+' / '+tot+'</p><p>'+msg+'</p><div class="secres">'+
    secs.map(s=>{const idx=lista.filter(i=>Q[i].s===s),a=idx.filter(i=>resp[i]&&resp[i].ok).length,rev=a<idx.length;
      return '<button data-rev="'+s+'" class="'+(rev?'rev':'')+'"><span>'+(rev?'🔁 Revisar ':'✅ ')+SEC[s]+'</span><span>'+a+' / '+idx.length+'</span></button>'}).join('')+
    '</div><button class="btn" id="refazer">🔄 Refazer (novas posições)</button></article>';
}

/* No computador, o painel e o mapa já abrem abertos */
if(matchMedia('(min-width:900px)').matches){$('#detPainel').open=true;$('#detMapa').open=true}
novoQuiz();
