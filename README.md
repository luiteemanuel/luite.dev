# Luite Emanuel — Portfólio

Portfólio pessoal construído com **Next.js 15** (export estático) e **Tailwind CSS v4**, com suporte a **PT/EN**, **modo claro/escuro** e seção interativa de **Cases em produção** (`Proffer · GCP Serverless`, `TIM Brasil · Medallion`, `Data Lakehouse · AWS + Trino`).

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build estático

```bash
npm run typecheck
npm run build
```

O build gera a pasta estática `out/` (incluindo `.nojekyll` para preservar `_next/` no GitHub Pages).

## Deploy no GitHub Pages

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica automaticamente o conteúdo de `out/` a cada push na branch `main` (detectando o `basePath` automaticamente via `actions/configure-pages`):

1. Crie o repositório público **`luite.dev`** no GitHub.
2. Envie o código:
   ```bash
   git push -u origin main
   ```
3. No repositório, acesse **Settings → Pages → Source** e selecione **GitHub Actions**.

## Domínio customizado (`luite.is-a.dev`)

Depois que o site estiver publicado em `https://luiteemanuel.github.io/luite.dev/`:

1. Faça um fork de `is-a-dev/register` e crie o arquivo `domains/luite.json`:
   ```json
   {
     "owner": {
       "username": "luiteemanuel",
       "email": "luiteemanuel@hotmail.com"
     },
     "records": {
       "CNAME": "luiteemanuel.github.io"
     }
   }
   ```
2. Abra o Pull Request e aguarde a aprovação.
3. No repositório `luite.dev`, configure **Settings → Pages → Custom domain** com `luite.is-a.dev`.
