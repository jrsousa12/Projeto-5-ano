// Ficha do "Ciclo de vida do sapo" (#ciclo, Ciências): etapas, textos e perguntas. **Calibrar aqui.**
// Base: material de sala (anfíbios: ovos sem casca na água; filhote na água com brânquias;
// adulto na terra, com pulmões e pele; volta à água para se reproduzir). EF03CI04 · EF03CI06.
// Em cada pergunta a 1ª alternativa é a certa (o motor embaralha). "Metamorfose" só como curiosidade.

export const HABILIDADE_CICLO = 'EF03CI04';
export const PRECISA_CICLO = ['ci-vertebrados', 'ci-animais-grupos'];

export const ETAPAS_CICLO = [
  {
    id: 'ovos', nome: 'Ovos',
    texto: 'A sapa põe muitos **ovos sem casca** dentro da **água**. Eles ficam juntinhos, numa geleia transparente.',
    perguntas: [
      { p: 'Como são os ovos do sapo?', alt: ['Sem casca, postos na água', 'Com casca dura, postos na terra', 'O sapo não põe ovos: o filhote nasce da barriga da mãe'],
        porque: 'Os anfíbios põem **ovos sem casca na água**. Ovo com casca é dos répteis e das aves.' },
      { p: 'Onde a sapa põe os ovos?', alt: ['Na água', 'Num ninho, no alto da árvore', 'Enterrados na areia da praia'],
        porque: 'Os ovos do sapo não têm casca: precisam ficar **na água** para não secar.' },
    ],
  },
  {
    id: 'girino', nome: 'Girino',
    texto: 'Do ovo sai o **girino**. Ele tem **cauda**, não tem pernas e vive **na água**. Respira por **brânquias**, como os peixes.',
    perguntas: [
      { p: 'Como o girino respira?', alt: ['Por brânquias, dentro da água', 'Por pulmões, fora da água', 'Só pela pele, fora da água'],
        porque: 'O filhote do sapo vive na água e respira por **brânquias**, como os peixes.' },
      { p: 'Onde vive o girino?', alt: ['Na água', 'Na terra, debaixo das folhas', 'Dentro do corpo da mãe'],
        porque: 'O girino tem cauda para nadar e brânquias: ele vive **na água**.' },
    ],
  },
  {
    id: 'pernas', nome: 'Girino com pernas',
    texto: 'O girino cresce: nascem as **pernas de trás**, depois as **da frente**, e a **cauda vai diminuindo**. Os **pulmões** começam a se formar.',
    perguntas: [
      { p: 'O que muda no girino quando ele cresce?', alt: ['Nascem as pernas e a cauda diminui', 'Nascem penas e um bico', 'A cauda cresce e ele continua sem pernas'],
        porque: 'Aos poucos nascem as **pernas** e a **cauda diminui** até sumir.' },
      { p: 'Quais pernas aparecem primeiro no girino?', alt: ['As de trás', 'As da frente', 'Ele nunca tem pernas'],
        porque: 'Primeiro nascem as **pernas de trás**; depois, as da frente.' },
    ],
  },
  {
    id: 'adulto', nome: 'Sapo adulto',
    texto: 'O **sapo adulto** não tem cauda e vive **na terra**, perto da água. Respira por **pulmões e pela pele**. Para pôr ovos, **volta para a água**.',
    perguntas: [
      { p: 'Como o sapo adulto respira?', alt: ['Por pulmões e pela pele', 'Por brânquias, como os peixes', 'Só pela boca, sem pulmões'],
        porque: 'Adulto, o sapo respira por **pulmões e pela pele**. Brânquias, só quando era girino.' },
      { p: 'Por que o sapo adulto volta para a água?', alt: ['Para pôr os ovos', 'Porque não consegue respirar na terra', 'Para fazer um ninho de galhos'],
        porque: 'Os anfíbios **dependem da água para a reprodução**: os ovos sem casca ficam na água.' },
      { p: 'O sapo vive parte da vida na água e parte na terra. De que grupo ele é?', alt: ['Anfíbios', 'Répteis', 'Peixes'],
        porque: 'Quem vive parte na água e parte na terra é **anfíbio**: sapo, rã e perereca.' },
    ],
  },
];

export const FIM_CICLO = 'Ovos → girino → girino com pernas → sapo adulto, e o ciclo recomeça! Essa grande transformação do corpo tem um nome: **metamorfose**. 🦉';
