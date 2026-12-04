import { z } from 'zod';

const nameSchema = z
  .string({ error: 'Informe o nome do cartão.' })
  .trim()
  .min(1, 'Informe o nome do cartão.')
  .max(30, 'O nome do cartão deve ter no máximo 30 caracteres.');

const colorSchema = z
  .string({ error: 'Selecione uma cor para o cartão.' })
  .trim()
  .min(1, 'Selecione uma cor para o cartão.');

const daySchema = z
  .number({ error: 'Informe um dia válido.' })
  .int('O dia deve ser um número inteiro.')
  .min(1, 'O dia deve ser entre 1 e 31.')
  .max(31, 'O dia deve ser entre 1 e 31.');

const centsSchema = z
  .number({ error: 'Informe um valor válido em centavos.' })
  .int('O valor deve ser informado em centavos inteiros.')
  .min(0, 'O valor não pode ser negativo.')
  .max(Number.MAX_SAFE_INTEGER, 'O valor informado é muito alto.');

const positiveCentsSchema = centsSchema.min(1, 'O limite deve ser maior que zero.');

export const CardInputSchema = z.object({
  name: nameSchema,
  color: colorSchema.optional(),
  closingDay: daySchema,
  dueDay: daySchema,
  limitCents: positiveCentsSchema,
  usedCents: centsSchema,
});

export const CreditCardSchema = CardInputSchema.extend({
  id: z
    .string({ error: 'Informe o identificador do cartão.' })
    .min(1, 'Informe o identificador do cartão.'),
  color: colorSchema,
  limitCents: centsSchema,
  createdAt: z.iso.datetime({ error: 'Informe uma data de criação ISO válida.' }),
  updatedAt: z.iso.datetime({ error: 'Informe uma data de atualização ISO válida.' }),
});

export type CardInput = z.infer<typeof CardInputSchema>;
export type CreditCard = z.infer<typeof CreditCardSchema>;

export type CardCycle = {
  closingDate: Date;
  dueDate: Date;
  daysToClose: number;
  daysToPay: number;
  isClosingDay: boolean;
  isBestPurchaseDay: boolean;
};

export type RankedCard = CardCycle & {
  card: CreditCard;
  availableCents: number;
  eligible: boolean;
};
