# spec.md — Especificação funcional

## 1. Objetivo
Dado o dia de hoje, mostrar qual cartão cadastrado dá **mais dias até o pagamento** da compra, e manter um painel simples de limite/uso.

## 2. Modelo de dados
```ts
type CreditCard = {
  id: string;            // crypto.randomUUID()
  name: string;          // 1–30 chars, ex.: "Nubank"
  color: string;         // hex ou token de paleta
  closingDay: number;    // 1–31, dia de fechamento da fatura
  dueDay: number;        // 1–31, dia de vencimento da fatura
  limitCents: number;    // >= 0
  usedCents: number;     // >= 0 (pode exceder o limite; mostrar alerta)
  createdAt: string;     // ISO
  updatedAt: string;     // ISO
};
```
Derivados (não persistir): `availableCents = limitCents - usedCents`, `usagePercent = used/limit`.

## 3. Cadastro/edição
- Campos: nome, dia de fechamento, dia de vencimento, limite (R$), total utilizado (R$), cor (opcional, paleta pré-definida).
- Validação Zod com mensagens em pt-BR. Dias entre 1 e 31. Limite > 0. Usado >= 0.
- Excluir com confirmação. Edição rápida do "total utilizado" direto no card (ação frequente).

## 4. Regra de recomendação (núcleo)
**Premissa:** compra feita no dia de fechamento ou depois entra na **próxima** fatura; compra antes do fechamento entra na fatura aberta.

Para cada cartão, com `today`:
1. `closingDate` = primeira data de fechamento **estritamente depois** de `today` (dia `closingDay` do mês corrente se ainda não chegou; senão do mês seguinte), com clamp ao último dia do mês.
2. `dueDate` = primeira data de vencimento **depois** de `closingDate`: se `dueDay > closingDay` → mesmo mês do fechamento; senão → mês seguinte (clamp).
3. `daysToPay = dueDate - today` (em dias).
4. `daysToClose = closingDate - today`.

**Ranking:**
1. Exclui cartões sem limite disponível suficiente (se o usuário informou o valor da compra; se não informou, exclui apenas `available <= 0`).
2. Ordena por `daysToPay` desc.
3. Desempate: maior `availableCents`, depois nome.
4. O 1º é o **Melhor cartão hoje**; os demais aparecem ordenados como alternativas, cada um com "paga em X dias" e "fecha em Y dias".
5. Se todos estiverem excluídos, exibir estado "Nenhum cartão com limite disponível" e listar mesmo assim com aviso.

**Rótulos auxiliares:** "Fecha amanhã" (daysToClose = 1), "Fecha hoje → próxima fatura" (hoje = closingDay), "Melhor dia de compra" quando hoje é o dia seguinte ao fechamento (daysToPay máximo do ciclo).

**Exemplo:** hoje = 10/dez. Cartão A (fecha 5, vence 15): fechamento 05/jan, vencimento 15/jan → 36 dias. Cartão B (fecha 28, vence 8): fechamento 28/dez, vencimento 08/jan → 29 dias. Recomendado: A.

## 5. Telas
1. **Início**: hero "Melhor cartão hoje" (nome, cor, dias até pagar, data de vencimento, limite disponível), campo opcional "Valor da compra", lista de alternativas, botão adicionar cartão.
2. **Lista de cartões**: resumo com total utilizado e limite somando todos os cartões, com percentual de utilização; cards individuais com barra de uso (verde <70%, âmbar 70–90%, vermelho >90%), fecha/vence e ação rápida de atualizar usado.
3. **Cadastro/edição** (bottom sheet no mobile).
4. **Detalhe do cartão**: linha do tempo do ciclo (hoje → fechamento → vencimento) e próximas 3 datas.
5. **Configurações**: tema (claro/escuro/sistema), exportar/importar backup JSON, apagar todos os dados, aviso de privacidade.
6. **Estado vazio**: ilustração simples + CTA "Cadastrar primeiro cartão".

## 6. PWA
- Manifest via `vite-plugin-pwa` (`vite.config.ts`): name, short_name, `display: standalone`, `theme_color`, `background_color`, ícones 192/512 + maskable, `lang: pt-BR`, `start_url: /`.
- Service worker gerado pelo Workbox com precache do app shell e `navigateFallback` para `index.html`; funciona 100% offline.
- Atualização automática do SW com aviso discreto "Nova versão disponível".
- Prompt de instalação discreto (`beforeinstallprompt`) e instrução para iOS (Compartilhar → Adicionar à Tela de Início).
- Atualizar "hoje" ao voltar o foco do app (`visibilitychange`) e à virada do dia.

## 7. Fora de escopo (v1)
Login, sincronização em nuvem, lançamento de transações, notificações push, múltiplas moedas, leitura de fatura.

## 8. Decisões (preencher durante o desenvolvimento)
- Compra no dia do fechamento → próxima fatura (premissa acima; trocar via constante `PURCHASE_ON_CLOSING_DAY_GOES_TO_NEXT` em `domain/recommend.ts`).
