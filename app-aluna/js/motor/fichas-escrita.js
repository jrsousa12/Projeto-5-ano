// Ficha do jogo "Escrever certo" (calibrar aqui). Entre [ ] está o pedaço que some; o emoji é opcional.
// Cada família: opções que aparecem, regra dita depois da resposta e palavras (parte veio do Ler e Brincar).
export const FAMILIAS = [
  { id: 'rr', opcoes: ['r', 'rr'], regra: 'Entre vogais, o som forte se escreve com RR. Com um R só, o som é fraco.',
    palavras: ['ca[rr]oça', 'ga[rr]afa 🍾', 'to[rr]e 🗼', 'a[r]ara 🦜', 'gi[r]afa 🦒', 'cenou[r]a 🥕', 'se[rr]ote 🪚', 'co[r]uja 🦉', 'te[rr]emoto', 'ba[rr]iga'] },
  { id: 'ss', opcoes: ['s', 'ss', 'z'], regra: 'Entre vogais, um S só tem som de Z. Para o som de S, use SS.',
    palavras: ['pê[ss]ego 🍑', 'gira[ss]ol 🌻', 'pá[ss]aro 🐦', 'ca[s]aco 🧥', 'te[s]oura ✂️', 'dino[ss]auro 🦕', 'me[s]a', 'vi[s]ita', 'progre[ss]o', 'pre[s]ente 🎁'] },
  { id: 'mn', opcoes: ['m', 'n'], regra: 'Antes de P e de B, sempre M. Antes das outras letras, N.',
    palavras: ['tro[m]pete 🎺', 'bo[m]beiro 🚒', 'ca[n]guru 🦘', 'la[n]terna 🔦', 'co[m]putador 💻', 'mo[n]tanha ⛰️', 'e[m]prego', 'i[n]verno', 'ta[m]bor 🥁', 'co[n]versa 💬'] },
  { id: 'xch', opcoes: ['x', 'ch'], regra: 'Não há uma regra só: depois de ditongo (caixa, peixe) e de EN (enxada) costuma ser X. As outras a gente guarda lendo.',
    palavras: ['cai[x]a 📦', 'pei[x]e 🐟', 'en[x]ada', '[ch]uva 🌧️', '[ch]ocolate 🍫', 'amei[x]a', '[ch]uteira', 'li[x]o 🗑️', 'fai[x]a', 'mo[ch]ila 🎒', 'en[x]ugar', '[ch]inelo 🩴'] },
  { id: 'cedilha', opcoes: ['ç', 'ss', 'c'], regra: 'O Ç só aparece antes de A, O e U e nunca começa palavra. Antes de E e I, o C já tem som de S.',
    palavras: ['cora[ç]ão ❤️', 'a[ç]úcar', 'po[ç]o', 'pa[ss]eio', 'va[ss]oura 🧹', 'cabe[ç]a', 'do[c]e 🍬', 'pro[ss]eguir', 'can[ç]ão 🎵', 'a[c]ima'] },
  { id: 'gj', opcoes: ['g', 'j'], regra: 'Antes de E e I, G e J têm o mesmo som: palavras em -AGEM, -IGEM e -UGEM são com G; as que vêm de outra com J continuam com J (laranja → laranjeira).',
    palavras: ['via[g]em ✈️', 'gara[g]em', 'laran[j]eira', '[g]irafa 🦒', '[j]iboia 🐍', 'cora[g]em', 'ti[g]ela', 'lo[j]ista', '[g]elatina', 'can[j]ica', 'ferru[g]em', 'tra[j]e'] },
  { id: 'lu', opcoes: ['l', 'u'], regra: 'No fim da sílaba, L e U têm o mesmo som. Ache uma palavra da família: sal → saleiro (L); verbos no passado terminam em U (ele cantou).',
    palavras: ['pape[l]', 'anima[l]', 'degra[u]', 'a[l]to', 'sa[u]dade', 'ca[l]ma', 'chapé[u]', 'jorna[l]', 'cé[u]'] },
  { id: 'h', opcoes: ['h', '(nada)'], regra: 'O H no começo não tem som, mas faz parte da palavra: hoje, hora, hotel.',
    palavras: ['[h]oje', '[h]ospital 🏥', '[h]ora', '[(nada)]onda 🌊', '[h]umano', '[(nada)]ontem', '[h]élice', '[(nada)]úmido', '[h]orta', '[(nada)]orelha'] },
  { id: 'maismas', opcoes: ['mais', 'mas'], regra: 'MAIS é o contrário de menos. MAS quer dizer “porém”.',
    palavras: ['Quero [mais] suco. 🧃', 'Estudei, [mas] fiquei com dúvida.', 'Ela é a [mais] alta da turma.', 'Choveu, [mas] fomos ao parque.', 'Falta [mais] um jogador.', 'O filme é longo, [mas] é divertido.'] },
  { id: 'malmau', opcoes: ['mal', 'mau'], regra: 'MAL é o contrário de bem. MAU é o contrário de bom.',
    palavras: ['O lobo [mau] assustou os porquinhos. 🐺', 'Dormi [mal] esta noite.', 'Ele está de [mau] humor.', 'O time jogou [mal].', 'Que [mau] cheiro!', 'A história foi [mal] contada.'] },
];
export const RODADAS_ESCRITA = 8;
