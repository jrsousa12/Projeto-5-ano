// Visual da Clau: quais acessórios a aluna já ganhou (pelas medalhas) e qual está usando.
import { ACESSORIOS } from '../clau-pecas.js';

export function acessoriosLiberados(estado) {
  return Object.entries(ACESSORIOS).filter(([, a]) => !a.momento && (!a.medalha || estado.medalhas?.[a.medalha])).map(([id]) => id);
}

// Acessório em uso: o escolhido, se ainda estiver liberado; senão o laço.
export function acessorioEscolhido(estado) {
  const id = estado.ajustes?.acessorio;
  return id && acessoriosLiberados(estado).includes(id) ? id : 'laco';
}

export function escolherAcessorio(estado, id) {
  if (!acessoriosLiberados(estado).includes(id)) return false;
  estado.ajustes.acessorio = id;
  return true;
}
