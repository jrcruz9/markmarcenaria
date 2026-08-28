-- SCHEMA DO BANCO DE DADOS - MARK MARCENARIA
-- Execute este script no SQL Editor do seu projeto Supabase.

-- =========================================================================
-- 1. TABELA DE PROJETOS (PORTFÓLIO)
-- =========================================================================
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text not null,
  media_url text not null,
  media_type text not null check (media_type in ('image', 'video')),
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ativar RLS
alter table public.projects enable row level security;

-- Políticas de Acesso
create policy "Allow public read-only access" on public.projects
  for select using (status = 'active');

create policy "Allow all authenticated access" on public.projects
  for all using (auth.role() = 'authenticated');

-- =========================================================================
-- 2. TABELA DE LEADS (CONTATOS/FUNIL)
-- =========================================================================
create table if not exists public.leads (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  is_whatsapp boolean not null default true,
  best_contact_time text not null check (best_contact_time in ('Manhã', 'Tarde', 'Noite')),
  address text,
  gdpr_consent boolean not null check (gdpr_consent = true),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ativar RLS
alter table public.leads enable row level security;

-- Políticas de Acesso
create policy "Allow public lead creation" on public.leads
  for insert with check (true);

create policy "Allow authenticated read leads" on public.leads
  for select using (auth.role() = 'authenticated');

-- =========================================================================
-- 3. CONFIGURAÇÃO DO BUCKET DE STORAGE (PORTFOLIO)
-- =========================================================================

-- Inserir o bucket na tabela de buckets
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

-- Política para permitir que qualquer pessoa veja os arquivos do bucket 'portfolio'
create policy "Public Access to Portfolio" on storage.objects
  for select using (bucket_id = 'portfolio');

-- Política para permitir que administradores façam upload/edição/deleção
create policy "Authenticated Admin Access to Portfolio" on storage.objects
  for all using (bucket_id = 'portfolio' and auth.role() = 'authenticated');
