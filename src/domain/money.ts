const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const BRL_AMOUNT_PATTERN = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/;

export function parseBRLToCents(value: string): number | null {
  const rawValue = value.trim();
  if (rawValue === '') return null;

  const trimmedValue = rawValue.replace(/^R\$\s*/i, '').trim();
  if (trimmedValue === '') {
    throw new TypeError('Informe um valor em reais válido, como R$ 1.234,56.');
  }

  if (!BRL_AMOUNT_PATTERN.test(trimmedValue)) {
    throw new TypeError('Informe um valor em reais válido, como R$ 1.234,56.');
  }

  const [wholePart, fractionalPart = ''] = trimmedValue.split(',');
  const wholeReais = Number(wholePart.replaceAll('.', ''));
  const cents = Number(fractionalPart.padEnd(2, '0'));
  const totalCents = wholeReais * 100 + cents;

  if (!Number.isSafeInteger(totalCents)) {
    throw new RangeError('O valor informado é muito alto.');
  }

  return totalCents;
}

export function formatBRL(cents: number): string {
  if (!Number.isSafeInteger(cents) || cents < 0) {
    throw new RangeError('O valor em centavos deve ser um inteiro não negativo.');
  }

  return brlFormatter.format(cents / 100);
}
