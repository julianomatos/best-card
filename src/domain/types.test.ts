import { describe, expect, it } from 'vitest';
import { CardInputSchema, CreditCardSchema } from './types';

const validInput = {
  name: '  Nubank  ',
  closingDay: 5,
  dueDay: 15,
  limitCents: 100_000,
  usedCents: 20_000,
};

describe('CardInputSchema', () => {
  it('aceita dados válidos sem cor selecionada e normaliza o nome', () => {
    const result = CardInputSchema.parse(validInput);

    expect(result.name).toBe('Nubank');
    expect(result.color).toBeUndefined();
  });

  it('valida o limite, o valor usado e os dias do ciclo', () => {
    expect(CardInputSchema.safeParse({ ...validInput, limitCents: 0 }).success).toBe(false);
    expect(CardInputSchema.safeParse({ ...validInput, usedCents: -1 }).success).toBe(false);
    expect(CardInputSchema.safeParse({ ...validInput, closingDay: 32 }).success).toBe(false);
    expect(CardInputSchema.safeParse({ ...validInput, name: 'x'.repeat(31) }).success).toBe(false);
  });
});

describe('CreditCardSchema', () => {
  it('valida os campos persistidos e permite limite zero no modelo', () => {
    const result = CreditCardSchema.safeParse({
      ...validInput,
      color: '#4f46e5',
      limitCents: 0,
      id: 'card-1',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    });

    expect(result.success).toBe(true);
  });

  it('retorna mensagens de validação em português', () => {
    const result = CardInputSchema.safeParse({ ...validInput, name: '' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Informe o nome do cartão.');
    }
  });
});
