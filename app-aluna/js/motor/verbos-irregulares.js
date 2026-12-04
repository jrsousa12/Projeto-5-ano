// Tabelas do livro (material de sala): pôr e os auxiliares ter, ser, haver e estar.
// Cada tempo: 6 formas (eu, tu, ele, nós, vós, eles). Imperativo: 5 (tu, você, nós, vós, vocês).
export const IRREGULARES = {
  pôr: {
    'ind-pres': 'ponho pões põe pomos pondes põem', 'ind-imperf': 'punha punhas punha púnhamos púnheis punham',
    'ind-perf': 'pus puseste pôs pusemos pusestes puseram', 'ind-mqp': 'pusera puseras pusera puséramos puséreis puseram',
    'ind-fut': 'porei porás porá poremos poreis porão', 'ind-futpret': 'poria porias poria poríamos poríeis poriam',
    'sub-pres': 'ponha ponhas ponha ponhamos ponhais ponham', 'sub-imperf': 'pusesse pusesses pusesse puséssemos pusésseis pusessem',
    'sub-fut': 'puser puseres puser pusermos puserdes puserem',
    'imp-afirm': 'põe ponha ponhamos ponde ponham', 'imp-neg': 'ponhas ponha ponhamos ponhais ponham',
    ger: 'pondo', part: 'posto',
  },
  ter: {
    'ind-pres': 'tenho tens tem temos tendes têm', 'ind-imperf': 'tinha tinhas tinha tínhamos tínheis tinham',
    'ind-perf': 'tive tiveste teve tivemos tivestes tiveram', 'ind-mqp': 'tivera tiveras tivera tivéramos tivéreis tiveram',
    'ind-fut': 'terei terás terá teremos tereis terão', 'ind-futpret': 'teria terias teria teríamos teríeis teriam',
    'sub-pres': 'tenha tenhas tenha tenhamos tenhais tenham', 'sub-imperf': 'tivesse tivesses tivesse tivéssemos tivésseis tivessem',
    'sub-fut': 'tiver tiveres tiver tivermos tiverdes tiverem',
    'imp-afirm': 'tem tenha tenhamos tende tenham', 'imp-neg': 'tenhas tenha tenhamos tenhais tenham',
    ger: 'tendo', part: 'tido',
  },
  ser: {
    'ind-pres': 'sou és é somos sois são', 'ind-imperf': 'era eras era éramos éreis eram',
    'ind-perf': 'fui foste foi fomos fostes foram', 'ind-mqp': 'fora foras fora fôramos fôreis foram',
    'ind-fut': 'serei serás será seremos sereis serão', 'ind-futpret': 'seria serias seria seríamos seríeis seriam',
    'sub-pres': 'seja sejas seja sejamos sejais sejam', 'sub-imperf': 'fosse fosses fosse fôssemos fôsseis fossem',
    'sub-fut': 'for fores for formos fordes forem',
    'imp-afirm': 'sê seja sejamos sede sejam', 'imp-neg': 'sejas seja sejamos sejais sejam',
    ger: 'sendo', part: 'sido',
  },
  haver: {
    'ind-pres': 'hei hás há havemos haveis hão', 'ind-imperf': 'havia havias havia havíamos havíeis haviam',
    'ind-perf': 'houve houveste houve houvemos houvestes houveram', 'ind-mqp': 'houvera houveras houvera houvéramos houvéreis houveram',
    'ind-fut': 'haverei haverás haverá haveremos havereis haverão', 'ind-futpret': 'haveria haverias haveria haveríamos haveríeis haveriam',
    'sub-pres': 'haja hajas haja hajamos hajais hajam', 'sub-imperf': 'houvesse houvesses houvesse houvéssemos houvésseis houvessem',
    'sub-fut': 'houver houveres houver houvermos houverdes houverem',
    'imp-afirm': 'há haja hajamos havei hajam', 'imp-neg': 'hajas haja hajamos hajais hajam',
    ger: 'havendo', part: 'havido',
  },
  estar: {
    'ind-pres': 'estou estás está estamos estais estão', 'ind-imperf': 'estava estavas estava estávamos estáveis estavam',
    'ind-perf': 'estive estiveste esteve estivemos estivestes estiveram', 'ind-mqp': 'estivera estiveras estivera estivéramos estivéreis estiveram',
    'ind-fut': 'estarei estarás estará estaremos estareis estarão', 'ind-futpret': 'estaria estarias estaria estaríamos estaríeis estariam',
    'sub-pres': 'esteja estejas esteja estejamos estejais estejam', 'sub-imperf': 'estivesse estivesses estivesse estivéssemos estivésseis estivessem',
    'sub-fut': 'estiver estiveres estiver estivermos estiverdes estiverem',
    'imp-afirm': 'está esteja estejamos estai estejam', 'imp-neg': 'estejas esteja estejamos estejais estejam',
    ger: 'estando', part: 'estado',
  },
};
