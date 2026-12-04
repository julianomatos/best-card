# tasks.md — Plano de desenvolvimento

Marque `[x]` ao concluir. Siga a ordem. Regras em `AGENTS.md`, funcional em `spec.md`.

## Fase 0 — Setup
- [ ] Criar projeto com `npm create vite` (template `react-ts`), React 19
- [ ] Configurar `strict`, alias `@/` (tsconfig + vite), ESLint, Prettier, scripts (`typecheck`, `test`, `preview`)
- [ ] Instalar Tailwind v4 com `@tailwindcss/vite`
- [ ] Instalar: react-router, zustand, zod, react-hook-form, @hookform/resolvers, date-fns, vite-plugin-pwa, vitest, jsdom, @testing-library/react
- [ ] Copiar export do Stitch para `design/` e extrair tokens (cores, raios, sombras, tipografia) para `@theme`/CSS vars
- [ ] Criar `design/ds.md` resumindo o design system (se o Stitch não gerou)

## Fase 1 — Domínio (puro + testes)
- [ ] `types.ts` e schemas Zod (`CreditCard`, `CardInput`)
- [ ] `money.ts`: parse/format BRL, centavos
- [ ] `dates.ts`: `clampDay`, `nextClosingDate`, `nextDueDate`, `daysBetween`
- [ ] `recommend.ts`: `computeCycle(card, today)` e `rankCards(cards, today, purchaseCents?)`
- [ ] Testes: virada de mês/ano, dia 29/30/31 em fevereiro, vencimento < fechamento, hoje = dia do fechamento, empate, sem limite, lista vazia
- [ ] Teste do exemplo da spec (A=36 dias, B=29 dias)

## Fase 2 — Persistência
- [ ] `cards-store.ts` (Zustand + persist, `version: 1`, `migrate`)
- [ ] Ações: add, update, remove, updateUsed, replaceAll
- [ ] Tratamento de localStorage indisponível/corrompido (storage seguro com try/catch)
- [ ] Backup: exportar JSON e importar com validação Zod (confirmar antes de sobrescrever)

## Fase 3 — UI
- [ ] Layout base e rotas (React Router): `/`, `/cartoes`, `/cartoes/:id`, `/configuracoes` (container mobile, safe-area, navegação conforme design)
- [ ] Componentes ui: Button, Input, CurrencyInput, DayPicker (1–31), Sheet, ProgressBar, Badge, ConfirmDialog
- [ ] `CardForm` (cadastro/edição) com validação e mensagens pt-BR
- [ ] `BestCardHero` + campo "Valor da compra" + `aria-live`
- [ ] `CardList` / `CardItem` com barra de uso e edição rápida do usado
- [ ] Tela de detalhe com linha do tempo do ciclo (rota inexistente → redirecionar para `/cartoes`)
- [ ] Estado vazio
- [ ] Configurações: tema (claro/escuro/sistema), backup, apagar dados, aviso de privacidade
- [ ] Atualizar "hoje" em `visibilitychange` e virada de dia

## Fase 4 — PWA
- [ ] Configurar `VitePWA` em `vite.config.ts`: manifest (name, short_name, `display: standalone`, `lang: pt-BR`, theme/background color, ícones 192/512/maskable), `registerType: 'autoUpdate'`, precache do app shell, `navigateFallback: '/index.html'`
- [ ] Ícones em `public/` + apple-touch-icon
- [ ] Meta tags no `index.html` (`theme-color`, `viewport-fit=cover`, `apple-mobile-web-app-*`)
- [ ] Prompt de instalação (`beforeinstallprompt`) no Android/desktop e dica para iOS
- [ ] Aviso discreto de "nova versão disponível" (hook `useRegisterSW`)
- [ ] Validar offline em build de produção (`pnpm build && pnpm preview`)

## Fase 5 — Qualidade
- [ ] Revisão de acessibilidade (teclado, leitor de tela, contraste)
- [ ] Lighthouse: PWA, Performance e Accessibility ≥ 90
- [ ] Teste manual em 375px, 414px e desktop; claro/escuro
- [ ] Conferir fidelidade visual com `design/`
- [ ] README curto (como rodar, regra de recomendação, privacidade)

## Fase 6 — Deploy
- [ ] Deploy estático (Vercel, Netlify ou Cloudflare Pages) com HTTPS e rewrite SPA para `index.html`
- [ ] Testar instalação no Android e iOS
