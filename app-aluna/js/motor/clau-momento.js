// A Clau muda conforme o horário e a prova: no dia da prova usa o trevo da sorte, na véspera os óculos
// de leitura e à noite a touca de dormir. Só a roupa do momento: o acessório escolhido volta depois.
// Desliga no Perfil (estado.ajustes.clauMomento = false).
export const NOITE_DE = 21;
export const NOITE_ATE = 6;

// diasProva: dias até a próxima prova (null se não há prova).
export function momentoClau(hora, diasProva) {
  if (diasProva === 0) return { id: 'prova', acessorio: 'trevo', fala: 'Hoje é dia de prova! Trouxe meu trevo da sorte. Respire fundo e leia com calma. 🍀' };
  if (diasProva === 1) return { id: 'vespera', acessorio: 'oculos', fala: 'Véspera de prova: coloquei meus óculos de leitura! Vamos fazer o plano da véspera? 🤓' };
  if (hora >= NOITE_DE || hora < NOITE_ATE) return { id: 'noite', acessorio: 'touca', fala: 'Já está tarde, hein! Estude só um pouquinho e vá dormir. Sono também ajuda a aprender! 🌙' };
  return null;
}

export const momentoLigado = (estado) => estado.ajustes?.clauMomento !== false;
