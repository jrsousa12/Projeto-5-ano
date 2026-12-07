/* Utilidades, tema, identificação, abas e resumo. */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const guarda={get(k){try{return localStorage.getItem('revlp8-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('revlp8-'+k,v)}catch(e){}}};
const coruja='<svg viewBox="0 0 120 120" aria-hidden="true"><use href="#clau"/></svg>';

/* Tema */
const html=document.documentElement;
function aplicaTema(t){html.dataset.tema=t;$('#btnTema').textContent=t==='escuro'?'☀️':'🌙'}
let tema=guarda.get('tema');
if(!tema){tema=(html.dataset.theme==='dark'||(!html.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches))?'escuro':'claro'}
aplicaTema(tema);
$('#btnTema').addEventListener('click',()=>{tema=tema==='escuro'?'claro':'escuro';aplicaTema(tema);guarda.set('tema',tema)});

/* Cabeçalho */
const CAMPOS=['escola','turma','prof','aluno'];
function resumoCab(){const a=$('#f-aluno').value.trim(),t=$('#f-turma').value.trim();$('#cabResumo').textContent=[a,t].filter(Boolean).join(' · ')}
CAMPOS.forEach(k=>{const el=$('#f-'+k);el.value=guarda.get(k)||'';el.addEventListener('input',()=>{guarda.set(k,el.value);resumoCab()})});
resumoCab();if($('#f-aluno').value.trim())$('#cabw').open=false;

/* Abas */
function abrirAba(a){
  document.querySelectorAll('.abas button').forEach(b=>{const s=b.dataset.aba===a;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});
  ['resumo','quiz'].forEach(v=>$('#v-'+v).hidden=v!==a);
}
const abasBt=[...document.querySelectorAll('.abas button')];
abasBt.forEach(b=>b.addEventListener('click',()=>abrirAba(b.dataset.aba)));
$('.abas').addEventListener('keydown',e=>{
  const i=abasBt.indexOf(document.activeElement);if(i<0)return;
  const n={ArrowRight:(i+1)%abasBt.length,ArrowLeft:(i-1+abasBt.length)%abasBt.length,Home:0,End:abasBt.length-1}[e.key];
  if(n===undefined)return;e.preventDefault();abasBt[n].focus();abrirAba(abasBt[n].dataset.aba);
});

function chips(sel,fn){
  const bs=document.querySelectorAll(sel+' button');
  bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(+b.dataset.s)}));
}
function mostraResumo(s){
  document.querySelectorAll('[data-res]').forEach(a=>a.hidden=+a.dataset.res!==s);
  document.querySelectorAll('#chipsResumo button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.s===s));
}
chips('#chipsResumo',mostraResumo);

