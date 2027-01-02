// Crianças, aparelhos e códigos no banco (telas/turma.js). As regras de quem pode o quê estão em banco/.
import { nuvem } from './acesso.js';

const CAMPOS = 'id,primeiro_nome,apelido,turmas(nome),aparelhos(usuario_id,desligado_em),vinculos(responsavel_id),consentimentos(cancelado_em)';
export const listarTurmas = () => nuvem.ler('turmas?select=id,nome,ano,escolas(nome)&order=nome');
export const listarCriancas = () => nuvem.ler(`criancas?select=${CAMPOS}&order=primeiro_nome`);

// Só o primeiro nome vai para o banco, mesmo que digitem o nome inteiro.
export const soPrimeiroNome = (nome) => String(nome).trim().split(/\s+/)[0].slice(0, 30);
export const cadastrar = (turma, nome, apelido) => nuvem.inserir('criancas', { turma_id: turma, primeiro_nome: soPrimeiroNome(nome), apelido: apelido.trim() || null });
export const apagarCrianca = (id) => nuvem.apagar(`criancas?id=eq.${id}`);
export const gerarCodigo = (id, tipo) => nuvem.funcao('criar_convite', { p_crianca: id, p_tipo: tipo });
export const desligarAparelhos = (id) => nuvem.mudar(`aparelhos?crianca_id=eq.${id}&desligado_em=is.null`, { desligado_em: new Date().toISOString() });

export const codigoBonito = (c) => `${c.slice(0, 4)}-${c.slice(4)}`;
