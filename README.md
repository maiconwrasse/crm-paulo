# CRM Vendas · Paulinho Poncio

CRM para vendedor Volkswagen — banco de clientes, controle de vendas, catálogo de veículos
(linha VW atual pré-cadastrada), painel e campanhas de aniversário. Login via Supabase Auth.

**Stack:** React + Vite + Supabase.

---

## 1. Instalar

```bash
npm install
```

## 2. Configurar o Supabase

1. Crie um projeto em https://supabase.com
2. Em **SQL Editor**, cole e rode o arquivo `supabase-schema.sql` (cria as tabelas + RLS).
3. Em **Authentication > Users**, clique em **Add user** e crie o login do Paulinho
   (e-mail + senha). Marque como confirmado.
4. Copie `.env.example` para `.env` e preencha com os dados de
   **Project Settings > API**:

```
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

## 3. Rodar

```bash
npm run dev
```

Na primeira vez que entrar, os 14 modelos da linha Volkswagen atual são
cadastrados automaticamente na aba **Veículos**.

## 4. Deploy (Vercel)

1. Suba o repositório no GitHub.
2. Importe na Vercel.
3. Em **Settings > Environment Variables**, adicione `VITE_SUPABASE_URL` e
   `VITE_SUPABASE_ANON_KEY`.
4. Deploy.

---

## Estrutura

```
src/
  App.jsx              # gate de login, estado global, abas
  main.jsx             # entrada React
  supabaseClient.js    # cliente Supabase
  data.js              # CRUD (jsonb-per-row) + seed do catálogo VW
  catalogo.js          # linha VW, cores, categorias, status
  helpers.js           # formatação, WhatsApp, cálculo de aniversários
  styles.css           # estilos (paleta azul VW)
  components/
    Login.jsx
    Painel.jsx         # clientes, vendas do mês, receita, em negociação
    Clientes.jsx
    Vendas.jsx
    Veiculos.jsx
    Campanhas.jsx      # aniversários
    modals.jsx         # formulários de cliente, venda e veículo
    ui.jsx             # componentes base (Card, Modal, KPI, etc.)
```

## Dados

Cada tabela guarda um registro por linha no formato `{ id, dados (jsonb), created_at }`.
O app lê e grava o objeto dentro de `dados`, mantendo tudo salvo no Supabase.
