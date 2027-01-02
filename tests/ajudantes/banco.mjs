// Banco (Supabase) SIMULADO para os testes de navegador: nada sai para a internet.
// `banco` muda durante o teste: papel, equipe, usuario, foraDoAr; `outras(url, req, json)` responde o resto.
export const SENHA = 'certa';

export function novoBanco(extra = {}) {
  return { papel: 'controle', equipe: [], provisoria: false, usuario: 'u1', foraDoAr: false, pedidos: [], outras: null, ...extra };
}

// alvo: página ou contexto do Playwright.
export async function simularBanco(alvo, banco = novoBanco()) {
  await alvo.route('https://*.supabase.co/**', async (rota) => {
    if (banco.foraDoAr) return rota.abort();
    const req = rota.request();
    const url = new URL(req.url());
    banco.pedidos.push(`${req.method()} ${url.pathname}${url.search}`);
    const json = (dados, status = 200) => rota.fulfill({ status, contentType: 'application/json', body: dados === undefined ? '' : JSON.stringify(dados) });
    if (url.pathname.endsWith('/token')) {
      const corpo = req.postDataJSON();
      if (corpo.password !== (banco.senha || SENHA)) return json({ msg: 'Invalid login credentials' }, 400);
      return json({ access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: banco.usuario, email: corpo.email, app_metadata: { trocar_senha: banco.provisoria } } });
    }
    if (url.pathname.endsWith('/logout')) return json(undefined, 204);
    const resposta = banco.outras?.(url, req, json);
    if (resposta) return resposta;
    if (url.pathname.endsWith('/perfis')) return json(banco.papel ? [{ papel: banco.papel }] : []);
    if (url.pathname.endsWith('/equipe')) return json(banco.equipe);
    return json({ message: 'não simulado' }, 404);
  });
  return banco;
}

export async function entrarPainel(p, senha = SENHA) {
  await p.locator('#email').fill('prof@exemplo.com');
  await p.locator('#senha').fill(senha);
  await p.getByRole('button', { name: 'Entrar', exact: true }).click();
}
