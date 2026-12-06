-- Base de dados das palavras (Supabase, projeto "brunnos-english-lab", região sa-east-1).
-- Já aplicada; mantida aqui como registro. Cada código de sincronização é um "cofre":
-- a tabela guarda só o hash SHA-256 do código, e o site acessa apenas pelas duas funções.
create extension if not exists pgcrypto with schema extensions;

create table public.cofres (
  id text primary key,
  palavras jsonb not null default '[]'::jsonb,
  atualizado timestamptz not null default now()
);
alter table public.cofres enable row level security;
revoke all on public.cofres from anon, authenticated;

create or replace function public.ler_palavras(codigo text)
returns jsonb language sql security definer set search_path = '' as $$
  select jsonb_build_object('palavras', c.palavras, 'atualizado', c.atualizado)
  from public.cofres c
  where c.id = encode(extensions.digest(codigo, 'sha256'), 'hex');
$$;

create or replace function public.salvar_palavras(codigo text, palavras jsonb)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare t timestamptz;
begin
  if codigo is null or length(codigo) < 16 or length(codigo) > 64 then raise exception 'codigo invalido'; end if;
  if jsonb_typeof(palavras) <> 'array' or pg_column_size(palavras) > 1000000 then raise exception 'dados invalidos'; end if;
  insert into public.cofres (id, palavras, atualizado)
  values (encode(extensions.digest(codigo, 'sha256'), 'hex'), palavras, now())
  on conflict (id) do update set palavras = excluded.palavras, atualizado = now()
  returning atualizado into t;
  return t;
end;
$$;

revoke execute on function public.ler_palavras(text) from public;
revoke execute on function public.salvar_palavras(text, jsonb) from public;
grant execute on function public.ler_palavras(text) to anon, authenticated;
grant execute on function public.salvar_palavras(text, jsonb) to anon, authenticated;
