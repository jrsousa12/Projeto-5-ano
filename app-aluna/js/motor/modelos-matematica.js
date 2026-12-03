// Situações das questões sorteadas de Matemática, no estilo das páginas do livro (ver roteiros/material-sala/ma-*.md).
// Calibrar = editar esta ficha (textos, nível, habilidade). As contas e os erros típicos ficam em contas-sorteadas.js.
// {a}, {b}, {f1}... são trocados pelos números sorteados.
export const MODELOS = [
  // As 4 operações (livro p. 46 a 55)
  { id: 'rodovia', assunto: 'ma-quatro-operacoes', conta: 'adicao', habilidade: 'EF05MA07', nivel: 2,
    enunciado: 'Passaram por uma rodovia {a} veículos na 1ª hora e {b} veículos na 2ª hora. Quantos veículos passaram nas duas horas?' },
  { id: 'tampinhas', assunto: 'ma-quatro-operacoes', conta: 'adicao', opcoes: { digitos: 4 }, habilidade: 'EF05MA07', nivel: 1,
    enunciado: 'A escola juntou {a} tampinhas em um mês e {b} tampinhas no mês seguinte. Quantas tampinhas juntou ao todo?' },
  { id: 'trator', assunto: 'ma-quatro-operacoes', conta: 'subtracao', habilidade: 'EF05MA07', nivel: 2,
    enunciado: 'Um trator custava {a} reais e foi comprado na promoção por {b} reais. De quantos reais foi a economia?' },
  { id: 'feira-livros', assunto: 'ma-quatro-operacoes', conta: 'subtracao', opcoes: { digitos: 4 }, habilidade: 'EF05MA07', nivel: 1,
    enunciado: 'Uma editora levou {a} livros para uma feira e vendeu {b}. Quantos livros sobraram?' },
  { id: 'guia', assunto: 'ma-quatro-operacoes', conta: 'multiplicacao', habilidade: 'EF05MA08', nivel: 2,
    enunciado: 'Um guia fez {a} visitas no ano, sempre com turmas de {b} pessoas. Quantas pessoas ele guiou?' },
  { id: 'balas', assunto: 'ma-quatro-operacoes', conta: 'divisao', habilidade: 'EF05MA08', nivel: 2,
    enunciado: 'Clara vai repartir {a} balas igualmente entre {b} amigas. Quantas balas cada amiga recebe e quantas sobram?' },
  // Frações (livro p. 154 a 160)
  { id: 'vasos', assunto: 'ma-operacoes-fracoes', conta: 'fracaoSoma', habilidade: 'EF06MA10', nivel: 1,
    enunciado: 'Bento vai pintar um lote de {d} vasos. De manhã pintou {f1} do lote e à tarde mais {f2}. Que fração do lote ele pintou nesse dia?' },
  { id: 'pizza', assunto: 'ma-operacoes-fracoes', conta: 'fracaoFalta', habilidade: 'EF06MA10', nivel: 2,
    enunciado: 'Uma pizza foi cortada em {d} fatias iguais e a família comeu {f} da pizza. Que fração da pizza sobrou?' },
  { id: 'melao', assunto: 'ma-operacoes-fracoes', conta: 'fracaoVezes', habilidade: 'EF06MA09', nivel: 2,
    enunciado: 'Um melão foi dividido em {d} fatias iguais. Cada um de {k} amigos comeu {f} do melão. Que fração do melão eles comeram juntos?' },
  { id: 'comparar', assunto: 'ma-comparar-fracoes', conta: 'compararFracoes', tipo: 'lacuna', habilidade: 'EF05MA05', nivel: 2,
    enunciado: 'Compare as frações e complete com <, > ou =: {f1} ___ {f2}' },
  // Medidas (livro p. 181 a 189)
  { id: 'restaurante', assunto: 'ma-medidas', conta: 'conversao', opcoes: { de: 'kg', para: 'g' }, tipo: 'lacuna', habilidade: 'EF05MA19', nivel: 1,
    enunciado: 'No restaurante, a comida pesou {x} kg. Isso é o mesmo que ___ gramas.' },
  { id: 'jarra', assunto: 'ma-medidas', conta: 'conversao', opcoes: { de: 'L', para: 'mL' }, tipo: 'lacuna', habilidade: 'EF05MA19', nivel: 1,
    enunciado: 'Uma jarra tem {x} L de suco. Isso é o mesmo que ___ mL.' },
  { id: 'obra', assunto: 'ma-medidas', conta: 'conversao', opcoes: { de: 't', para: 'kg' }, tipo: 'lacuna', habilidade: 'EF05MA19', nivel: 2,
    enunciado: 'Para uma obra, compraram {x} t de areia. Isso é o mesmo que ___ quilogramas.' },
  { id: 'jogo', assunto: 'ma-medidas', conta: 'horario', habilidade: 'EF04MA22', nivel: 2,
    enunciado: 'Um treino de futebol começou às {ini} e durou {dur} minutos. A que horas o treino terminou?' },
  { id: 'portao', assunto: 'ma-medidas', conta: 'horario', opcoes: { sentido: 'antes' }, habilidade: 'EF04MA22', nivel: 3,
    enunciado: 'O portão da escola fecha às {ini}. Camila leva {dur} minutos para se arrumar e chegar à escola. A que horas, no máximo, ela deve começar a se arrumar?' },
];
