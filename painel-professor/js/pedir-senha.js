// Pede a senha de novo antes de uma ação séria (apagar, mexer em acessos). Promessa: o resultado da ação, ou null se desistiu.
import { nuvem, mensagem } from './acesso.js';
import { abrirCaixa } from './caixa.js';

export function pedirSenha({ titulo, texto, sim, campos = [], explicar = mensagem, aoConfirmar = () => true }) {
  return abrirCaixa({
    titulo, texto, sim, campos: [...campos, { id: 'senha', rotulo: 'Sua senha', tipo: 'password' }],
    mensagem: (e) => (e.tipo === 'entrada' ? 'Senha errada. Tente de novo.' : explicar(e)),
    async aoEnviar({ senha, ...valores }) {
      await nuvem.confirmarSenha(senha);
      return aoConfirmar(valores);
    },
  });
}
