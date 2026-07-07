-- ============================================================
-- CRM Vendas Paulinho Poncio — schema Supabase
-- Rode este arquivo em: Supabase > SQL Editor > New query > Run
-- Padrão jsonb-per-row (cada linha guarda um blob em "dados")
-- ============================================================

create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  dados jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.vendas (
  id uuid primary key default gen_random_uuid(),
  dados jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.veiculos (
  id uuid primary key default gen_random_uuid(),
  dados jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
alter table public.clientes enable row level security;
alter table public.vendas   enable row level security;
alter table public.veiculos enable row level security;

-- Acesso liberado para qualquer usuário autenticado (ferramenta de uso interno)
do $$
declare t text;
begin
  foreach t in array array['clientes','vendas','veiculos'] loop
    execute format('drop policy if exists "auth_all" on public.%I;', t);
    execute format(
      'create policy "auth_all" on public.%I for all
         to authenticated using (true) with check (true);', t);
  end loop;
end $$;
