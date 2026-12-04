// Álbum de figurinhas dos animais (Ciências): cada acerto numa questão de Ciências cola uma figurinha nova
// (sorteada entre as que faltam). Completo o álbum, os acertos contam como "repetidas".
// Estado: estado.album = { ids: { id: dia }, repetidas, nova }. **Calibrar a lista aqui.**
// img = ilustração do projeto Animais (8º ano) em img/ciencias/<img>.webp; o emoji fica de reserva.
// Grupos iguais aos da ficha dos jogos (fichas-jogos.js), conferidos no teste.

export const FIGURINHAS = [
  { id: 'tubarao', nome: 'Tubarão', img: 'tubarao', emoji: '🦈', grupo: 'Peixes', fato: 'Respira pelas brânquias e troca de dentes muitas vezes na vida.' },
  { id: 'peixe-palhaco', nome: 'Peixe-palhaço', img: 'peixe-tropical', emoji: '🐠', grupo: 'Peixes', fato: 'Vive entre os tentáculos da anêmona-do-mar, que o protege.' },
  { id: 'sapo', nome: 'Sapo', img: 'sapo', emoji: '🐸', grupo: 'Anfíbios', fato: 'Nasce na água como girino e, adulto, vive também na terra.' },
  { id: 'jacare', nome: 'Jacaré', img: 'jacare', emoji: '🐊', grupo: 'Répteis', fato: 'Tem a pele coberta de escamas duras e bota ovos em ninhos na beira dos rios.' },
  { id: 'tartaruga', nome: 'Tartaruga', img: 'tartaruga', emoji: '🐢', grupo: 'Répteis', fato: 'Tem um casco que protege o corpo e bota ovos.' },
  { id: 'cobra', nome: 'Cobra', img: 'serpente', emoji: '🐍', grupo: 'Répteis', fato: 'Não tem patas e troca de pele enquanto cresce.' },
  { id: 'lagartixa', nome: 'Lagartixa', img: 'lagarto', emoji: '🦎', grupo: 'Répteis', fato: 'Consegue soltar a cauda para fugir, e a cauda cresce de novo.' },
  { id: 'pato', nome: 'Pato', img: 'pato', emoji: '🦆', grupo: 'Aves', fato: 'Tem penas, bico achatado e pés com membranas para nadar; bota ovos.' },
  { id: 'pinguim', nome: 'Pinguim', img: 'pinguim', emoji: '🐧', grupo: 'Aves', fato: 'É uma ave que não voa, mas nada muito bem.' },
  { id: 'papagaio', nome: 'Papagaio', img: 'papagaio', emoji: '🦜', grupo: 'Aves', fato: 'Consegue imitar sons, até a voz das pessoas.' },
  { id: 'coruja', nome: 'Coruja', img: 'coruja', emoji: '🦉', grupo: 'Aves', fato: 'Caça à noite e enxerga muito bem no escuro. Prima da Clau!' },
  { id: 'baleia', nome: 'Baleia', img: 'baleia', emoji: '🐋', grupo: 'Mamíferos', fato: 'Vive no mar, mas respira pelos pulmões, e o filhote mama.' },
  { id: 'morcego', nome: 'Morcego', img: 'morcego', emoji: '🦇', grupo: 'Mamíferos', fato: 'É o único mamífero que voa de verdade.' },
  { id: 'cachorro', nome: 'Cachorro', img: 'cachorro', emoji: '🐕', grupo: 'Mamíferos', fato: 'Tem pelos e os filhotes mamam o leite da mãe.' },
  { id: 'golfinho', nome: 'Golfinho', img: 'golfinho', emoji: '🐬', grupo: 'Mamíferos', fato: 'Sobe à superfície para respirar o ar por um buraco no alto da cabeça.' },
  { id: 'aranha', nome: 'Aranha', img: 'aranha', emoji: '🕷️', grupo: 'Artrópodes', fato: 'Tem 8 patas; muitas fazem teias de seda.' },
  { id: 'borboleta', nome: 'Borboleta', img: 'borboleta', emoji: '🦋', grupo: 'Artrópodes', fato: 'Antes de voar, foi lagarta e depois casulo (metamorfose).' },
  { id: 'caranguejo', nome: 'Caranguejo', img: 'caranguejo', emoji: '🦀', grupo: 'Artrópodes', fato: 'Tem uma carapaça dura e anda de lado.' },
  { id: 'abelha', nome: 'Abelha', img: 'abelha', emoji: '🐝', grupo: 'Artrópodes', fato: 'Leva o pólen de flor em flor e produz mel.' },
  { id: 'polvo', nome: 'Polvo', img: 'polvo', emoji: '🐙', grupo: 'Moluscos', fato: 'Tem 8 braços e corpo mole, sem concha.' },
  { id: 'caracol', nome: 'Caracol', img: 'caracol', emoji: '🐌', grupo: 'Moluscos', fato: 'Tem corpo mole protegido por uma concha.' },
  { id: 'lula', nome: 'Lula', img: 'lula', emoji: '🦑', grupo: 'Moluscos', fato: 'Solta uma tinta escura na água para fugir dos predadores.' },
  { id: 'minhoca', nome: 'Minhoca', img: 'grupo-anelideo', emoji: '🪱', grupo: 'Anelídeos', fato: 'Tem o corpo em anéis e cava túneis que deixam o solo fofo.' },
  { id: 'estrela-do-mar', nome: 'Estrela-do-mar', img: 'grupo-equinodermo', emoji: '⭐', grupo: 'Equinodermos', fato: 'Se perder um braço, pode fazer crescer outro.' },
];

// Assuntos que dão figurinha: os de Ciências (ids começam com "ci-").
export const daFigurinha = (assuntoId) => String(assuntoId).startsWith('ci-');

export function ganharFigurinha(estado, hoje, aleatorio = Math.random) {
  const al = (estado.album ||= { ids: {}, repetidas: 0, nova: null });
  const faltam = FIGURINHAS.filter((f) => !al.ids[f.id]);
  if (!faltam.length) { al.repetidas = (al.repetidas || 0) + 1; return null; }
  const f = faltam[Math.floor(aleatorio() * faltam.length)];
  al.ids[f.id] = hoje;
  al.nova = f.id;
  return f;
}

// Pega (e limpa) a figurinha recém-ganha, para o aviso na tela.
export function figurinhaNova(estado) {
  const id = estado.album?.nova;
  if (!id) return null;
  estado.album.nova = null;
  return FIGURINHAS.find((f) => f.id === id) || null;
}

export const contarFigurinhas = (estado) => FIGURINHAS.filter((f) => estado.album?.ids?.[f.id]).length;
