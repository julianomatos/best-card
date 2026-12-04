# AGENTS.md — Best Card

## Visão geral
PWA mobile-first (SPA) para gerenciar cartões de crédito e indicar, a cada dia, **qual cartão usar** para ter o maior prazo até o pagamento. Sem login, sem backend: todos os dados ficam no dispositivo (localStorage). Funciona offline e é instalável.

Leia também: `spec.md` (regras de negócio), `tasks.md` (plano de execução), `design/` (export do Google Stitch) e `design/ds.md` (design system, se existir).

## Stack
- React 19 + Vite + TypeScript `strict`
- React Router (rotas client-side)
- Tailwind CSS v4 via `@tailwindcss/vite` (tokens extraídos de `design/`)
- Zustand + middleware `persist` (localStorage, com `version` e `migrate`)
- Zod + React Hook Form
- date-fns (locale `pt-BR`)
- PWA: `vite-plugin-pwa` (Workbox, `registerType: 'autoUpdate'`), manifest definido em `vite.config.ts`
- Testes: Vitest + Testing Library
- Gerenciador de pacotes: pnpm

## Estrutura de pastas
```
index.html        # meta tags PWA/iOS, theme-color, viewport-fit=cover
vite.config.ts    # react, tailwind, VitePWA (manifest + workbox)
public/           # ícones 192/512/maskable, apple-touch-icon, favicon
src/
  main.tsx        # bootstrap, Router, registro do SW
  App.tsx         # layout + rotas
  routes/         # home, cartoes, cartao-detalhe, configuracoes
  domain/         # TS puro, SEM React/DOM: types.ts, dates.ts, recommend.ts, money.ts
  store/          # cards-store.ts (Zustand persist)
  components/     # ui/ (primitivos) e features/ (card-form, best-card-hero, card-list...)
  lib/            # utils, schemas zod, backup (export/import JSON), pwa-install
design/           # export do Stitch (html/png) e ds.md
```

## Regras inegociáveis
1. **Domínio puro e testado.** Toda lógica de recomendação/datas fica em `src/domain` e recebe `today: Date` por parâmetro (nunca chame `new Date()` dentro das funções).
2. **Dinheiro em centavos (inteiro).** Formate só na UI com `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`. Input de moeda com máscara.
3. **Datas = dia do mês (1–31).** Faça clamp para o último dia do mês quando o dia não existir (ex.: dia 31 em fevereiro).
4. **Privacidade.** NÃO armazenar número, CVV ou validade do cartão. Apenas nome/apelido, cor, dias, limite e usado. Zero chamadas de rede com dados do usuário; sem analytics.
5. **Local-first.** Persistência via store com `persist`; tratar localStorage indisponível/corrompido sem quebrar o app (fallback para estado vazio). Oferecer exportar/importar backup em JSON (validado por Zod).
6. **Mobile-first.** Layout pensado para 360–430px; botões com alvo mínimo 44px; respeitar `safe-area-inset`; funcionar também em desktop (container centralizado, max-w-md/lg).
7. **Acessibilidade.** Contraste AA, labels em todos os inputs, foco visível, `aria-live` na mudança do cartão recomendado, nunca depender só de cor para indicar status.
8. **Idioma.** Toda UI em pt-BR. Código, nomes de variáveis e commits em inglês.
9. **Sem SSR.** É uma SPA pura: não usar APIs de servidor. O `persist` do Zustand lê o localStorage de forma síncrona, então não há mismatch de hidratação; ainda assim, nunca acesse `localStorage` fora do store/`lib`.
10. **Fidelidade ao design.** Siga `design/` (cores, espaçamentos, tipografia). Extraia tokens para CSS vars/`@theme` do Tailwind em vez de valores soltos.
11. **Hospedagem estática.** O deploy precisa de fallback SPA (rewrite de todas as rotas para `index.html`). Usar `base: '/'` e `start_url: '/'` no manifest, salvo decisão em contrário.

## Comandos
```
pnpm dev        # desenvolvimento (Vite)
pnpm build      # tsc -b && vite build (gera service worker)
pnpm preview    # servir build de produção (testar PWA/offline)
pnpm test       # vitest
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
```

## Definição de pronto (por task)
- Typecheck, lint e testes passando.
- Lógica de domínio com testes unitários (casos de borda: virada de mês/ano, dia 29–31, vencimento < fechamento).
- Testado em viewport 375px e instalado como PWA (Lighthouse PWA/Accessibility ≥ 90).
- Task marcada em `tasks.md`.

## Como trabalhar
- Execute as tasks de `tasks.md` em ordem; uma fase por vez, commits pequenos (Conventional Commits).
- Em caso de ambiguidade de regra de negócio, siga `spec.md`; se faltar, registre a suposição em `spec.md` na seção "Decisões".
- Não adicione dependências fora da stack sem justificar no commit.
