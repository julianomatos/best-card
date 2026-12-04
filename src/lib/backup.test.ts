import { describe, expect, it, vi } from 'vitest';
import { exportBackup, importBackup } from './backup';
import type { CreditCard } from '@/domain/types';

const card: CreditCard = {
  id: 'card-1',
  name: 'Nubank',
  color: '#4f46e5',
  closingDay: 5,
  dueDay: 15,
  limitCents: 100_000,
  usedCents: 20_000,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('exportBackup', () => {
  it('exports versioned JSON containing validated cards', () => {
    const backup = JSON.parse(exportBackup([card]));

    expect(backup).toEqual({ version: 1, cards: [card] });
  });

  it('rejects invalid cards instead of exporting them', () => {
    expect(() => exportBackup([{ ...card, dueDay: 32 }])).toThrow();
  });
});

describe('importBackup', () => {
  it('requires explicit confirmation before returning cards to replace existing data', () => {
    const confirmOverwrite = vi.fn(() => false);

    expect(importBackup(exportBackup([card]), confirmOverwrite)).toEqual({ status: 'cancelled' });
    expect(confirmOverwrite).toHaveBeenCalledWith(1);
  });

  it('returns validated cards after confirmation', () => {
    const result = importBackup(exportBackup([card]), () => true);

    expect(result).toEqual({ status: 'imported', cards: [card] });
  });

  it('rejects invalid JSON and incompatible backup content', () => {
    expect(() => importBackup('{invalid', () => true)).toThrow(
      'O arquivo de backup não contém um JSON válido.',
    );
    expect(() => importBackup('{"version":2,"cards":[]}', () => true)).toThrow(
      'O arquivo de backup é inválido ou contém cartões incompatíveis.',
    );
    expect(() =>
      importBackup(JSON.stringify({ version: 1, cards: [{ ...card, usedCents: -1 }] }), () => true),
    ).toThrow('O arquivo de backup é inválido ou contém cartões incompatíveis.');
  });
});
