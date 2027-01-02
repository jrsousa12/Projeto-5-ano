// Função do servidor "equipe": contas da equipe (criar, nova senha, apagar) e troca da própria senha.
// É o único lugar que usa a chave secreta (o Supabase a entrega aqui; nunca vai ao navegador nem ao repositório).
import { tratar } from './logica.js';

Deno.serve((req: Request) => tratar(req, {
  url: Deno.env.get('SUPABASE_URL')!,
  secreta: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
}));
