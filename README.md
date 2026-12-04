# Best Card

PWA mobile-first para descobrir qual cartão usar hoje e acompanhar os limites. Os cartões ficam
somente no dispositivo; não há login, sincronização ou envio de dados financeiros.

## Executar

```bash
pnpm install
pnpm dev
```

Validar a versão de produção e os testes:

```bash
pnpm build
pnpm preview
pnpm test
pnpm lint
```

## Recomendação

O app recomenda o cartão com mais dias até o vencimento. Compras no dia do fechamento ou depois
entram na próxima fatura. Ao informar um valor de compra, cartões sem limite disponível suficiente
não são recomendados.

## Privacidade e backup

Os dados são salvos localmente neste dispositivo. O app não armazena número, CVV ou validade do
cartão. Use Configurações para exportar ou importar um backup JSON; proteja o arquivo exportado.
