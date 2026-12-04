import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createCardsStore } from './cards-store';
import type { CreditCard } from '@/domain/types';

const storageName = 'best-card.cards.test';

const validInput = {
  name: 'Nubank',
  closingDay: 5,
  dueDay: 15,
  limitCents: 100_000,
  usedCents: 20_000,
};

function savedCard(id: string): CreditCard {
  return {
    ...validInput,
    id,
    color: '#4f46e5',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

beforeEach(() => {
  localStorage.removeItem(storageName);
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(storageName);
});

describe('cards store actions', () => {
  it('creates, updates, replaces, removes, and persists cards', () => {
    const store = createCardsStore(storageName);
    const added = store.getState().addCard(validInput);

    expect(added.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
    expect(added.color).toBe('#4f46e5');

    const updated = store.getState().updateCard(added.id, {
      ...validInput,
      name: 'Nubank Ultravioleta',
    });
    expect(updated.name).toBe('Nubank Ultravioleta');
    expect(updated.createdAt).toBe(added.createdAt);

    const updatedUsage = store.getState().updateUsed(added.id, 120_000);
    expect(updatedUsage.usedCents).toBe(120_000);

    store.getState().replaceAll([savedCard('replacement')]);
    expect(store.getState().cards.map((card) => card.id)).toEqual(['replacement']);

    const serialized = localStorage.getItem(storageName);
    if (serialized === null) throw new Error('O estado deveria ter sido persistido.');
    expect(JSON.parse(serialized).version).toBe(1);

    const restoredStore = createCardsStore(storageName);
    expect(restoredStore.getState().cards).toEqual([savedCard('replacement')]);

    restoredStore.getState().removeCard('replacement');
    expect(restoredStore.getState().cards).toEqual([]);
  });

  it('rejects invalid updates and unknown card identifiers', () => {
    const store = createCardsStore(storageName);

    expect(() => store.getState().addCard({ ...validInput, closingDay: 32 })).toThrow();
    expect(() => store.getState().updateUsed('missing', 0)).toThrow('Cartão não encontrado.');
    expect(() => store.getState().updateUsed('missing', -1)).toThrow();
  });
});

describe('cards store persistence recovery', () => {
  it('migrates valid cards from an older persisted version', () => {
    localStorage.setItem(
      storageName,
      JSON.stringify({ state: { cards: [savedCard('legacy')] }, version: 0 }),
    );

    const store = createCardsStore(storageName);

    expect(store.getState().cards).toEqual([savedCard('legacy')]);
    const serialized = localStorage.getItem(storageName);
    if (serialized === null) throw new Error('O estado migrado deveria ter sido persistido.');
    expect(JSON.parse(serialized).version).toBe(1);
  });

  it('falls back to an empty state and clears corrupt JSON', () => {
    localStorage.setItem(storageName, '{invalid json');
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const store = createCardsStore(storageName);

    expect(store.getState().cards).toEqual([]);
    expect(localStorage.getItem(storageName)).toBeNull();
    expect(console.error).toHaveBeenCalled();
  });

  it('keeps in-memory actions working when localStorage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage access denied');
    });
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const store = createCardsStore(storageName);

    expect(store.getState().cards).toEqual([]);
    expect(store.getState().addCard(validInput).name).toBe('Nubank');
    expect(store.getState().cards).toHaveLength(1);
    expect(console.error).toHaveBeenCalled();
  });
});
