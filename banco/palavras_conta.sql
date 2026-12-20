-- Base de dados das palavras (Supabase, projeto "Feragacci", região sa-east-1). Já aplicada em 20/12/2026.
-- O projeto "brunnos-english-lab" foi pausado em 19/12/2026 (limite de 2 projetos ativos no plano gratuito);
-- a tabela vive no projeto do jogo, isolada pelas políticas abaixo.
-- Uma linha por conta (Supabase Auth, e-mail e senha). Cada usuário só lê e altera a própria linha.
create table public.palavras_conta (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  palavras jsonb not null default '[]'::jsonb,
  atualizado timestamptz not null default now(),
  constraint palavras_lista check (jsonb_typeof(palavras) = 'array'),
  constraint palavras_tamanho check (pg_column_size(palavras) < 1000000)
);
alter table public.palavras_conta enable row level security;
revoke all on public.palavras_conta from anon;
grant select, insert, update on public.palavras_conta to authenticated;

create policy "ler as proprias palavras" on public.palavras_conta
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "criar a propria lista" on public.palavras_conta
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "alterar a propria lista" on public.palavras_conta
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Progresso (XP, dias seguidos, acertos, erros, nível) na mesma linha da conta.
alter table public.palavras_conta
  add column progresso jsonb not null default '{}'::jsonb,
  add constraint progresso_objeto check (jsonb_typeof(progresso) = 'object'),
  add constraint progresso_tamanho check (pg_column_size(progresso) < 1000000);
