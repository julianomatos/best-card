# tasks.md — Plano de desenvolvimento

Marque `[x]` ao concluir. Siga a ordem. Regras em `AGENTS.md`, funcional em `spec.md`.

## Fase 0 — Setup

- [x] Criar projeto com `npm create vite` (template `react-ts`), React 19
- [x] Configurar `strict`, alias `@/` (tsconfig + vite), ESLint, Prettier, scripts (`typecheck`, `test`, `preview`)
- [x] Instalar Tailwind v4 com `@tailwindcss/vite`
- [x] Instalar: react-router, zustand, zod, react-hook-form, @hookform/resolvers, date-fns, vite-plugin-pwa, vitest, jsdom, @testing-library/react
- [x] Copiar export do Stitch para `design/` e extrair tokens (cores, raios, sombras, tipografia) para `@theme`/CSS vars
- [x] Criar `design/ds.md` resumindo o design system

## Fase 1 — Domínio (puro + testes)

- [x] `types.ts` e schemas Zod (`CreditCard`, `CardInput`)
- [x] `money.ts`: parse/format BRL, centavos
- [x] `dates.ts`: `clampDay`, `nextClosingDate`, `nextDueDate`, `daysBetween`
- [x] `recommend.ts`: `computeCycle(card, today)` e `rankCards(cards, today, purchaseCents?)`
- [x] Testes: virada de mês/ano, dia 29/30/31 em fevereiro, vencimento < fechamento, hoje = dia do fechamento, empate, sem limite, lista vazia
- [x] Teste do exemplo da spec (A=36 dias, B=29 dias)

## Fase 2 — Persistência

- [x] `cards-store.ts` (Zustand + persist, `version: 1`, `migrate`)
- [x] Ações: add, update, remove, updateUsed, replaceAll
- [x] Tratamento de localStorage indisponível/corrompido (storage seguro com try/catch)
- [x] Backup: exportar JSON e importar com validação Zod (confirmar antes de sobrescrever)

## Fase 3 — UI

- [x] Layout base e rotas (React Router): `/`, `/cartoes`, `/cartoes/:id`, `/configuracoes` (container mobile, safe-area, navegação conforme design)
- [x] Componentes ui: Button, Input, CurrencyInput, DayPicker (1–31), Sheet, ProgressBar, Badge, ConfirmDialog
- [x] `CardForm` (cadastro/edição) com validação e mensagens pt-BR
- [x] `BestCardHero` + campo "Valor da compra" + `aria-live`
- [x] `CardList` / `CardItem` com barra de uso e edição rápida do usado; resumo agregado de limite e uso
- [x] Tela de detalhe com linha do tempo do ciclo (rota inexistente → redirecionar para `/cartoes`)
- [x] Estado vazio
- [x] Configurações: tema (claro/escuro/sistema), backup, apagar dados, aviso de privacidade
- [x] Atualizar "hoje" em `visibilitychange` e virada de dia

## Fase 4 — PWA

- [x] Configurar `VitePWA` em `vite.config.ts`: manifest (name, short_name, `display: standalone`, `lang: pt-BR`, theme/background color, ícones 192/512/maskable), `registerType: 'autoUpdate'`, precache do app shell, `navigateFallback: '/index.html'`
- [x] Ícones em `public/` + apple-touch-icon
- [x] Meta tags no `index.html` (`theme-color`, `viewport-fit=cover`, `apple-mobile-web-app-*`)
- [x] Prompt de instalação (`beforeinstallprompt`) no Android/desktop e dica para iOS
- [x] Aviso discreto de "nova versão disponível" (hook `useRegisterSW`)
- [x] Validar offline em build de produção (`pnpm build && pnpm preview`)

## Fase 5 — Qualidade

- [x] Revisão de acessibilidade (teclado, leitor de tela, contraste)
- [x] Lighthouse: PWA, Performance e Accessibility ≥ 90
- [x] Teste manual em 375px, 414px e desktop; claro/escuro
- [x] Conferir fidelidade visual com `design/`
- [x] README curto (como rodar, regra de recomendação, privacidade)

## Fase 6 — Deploy

- [x] Deploy estático Cloudflare Pages com HTTPS e rewrite SPA para `index.html`
- [x] Testar instalação no Android e iOS
