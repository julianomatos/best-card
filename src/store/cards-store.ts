import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { create } from 'zustand';
import { z } from 'zod';
import { CardInputSchema, CreditCardSchema, type CardInput, type CreditCard } from '@/domain/types';

export const CARDS_STORAGE_KEY = 'best-card.cards';
export const CARDS_STORE_VERSION = 1;

const DEFAULT_CARD_COLOR = '#4f46e5';

const PersistedCardsSchema = z.object({
  cards: z.array(CreditCardSchema),
});

const PersistedEnvelopeSchema = z.object({
  state: z.unknown(),
  version: z.number().int().nonnegative().optional(),
});

type PersistedCards = z.infer<typeof PersistedCardsSchema>;

export type CardsStore = {
  cards: CreditCard[];
  addCard: (input: CardInput) => CreditCard;
  updateCard: (id: string, input: CardInput) => CreditCard;
  removeCard: (id: string) => void;
  updateUsed: (id: string, usedCents: number) => CreditCard;
  replaceAll: (cards: CreditCard[]) => void;
};

function logStorageFailure(action: string, error: unknown): void {
  console.error(`Não foi possível ${action} os dados dos cartões no armazenamento local.`, error);
}

function discardStoredData(name: string): void {
  try {
    globalThis.localStorage.removeItem(name);
  } catch (error) {
    logStorageFailure('remover dados corrompidos do', error);
  }
}

function isStoredDataValid(value: string): boolean {
  let decoded: unknown;
  try {
    decoded = JSON.parse(value);
  } catch (error) {
    console.error('Os dados salvos dos cartões não são um JSON válido.', error);
    return false;
  }

  const envelope = PersistedEnvelopeSchema.safeParse(decoded);
  if (!envelope.success) {
    console.error('Os dados salvos dos cartões têm um formato inválido.');
    return false;
  }

  if (envelope.data.version !== undefined && envelope.data.version !== CARDS_STORE_VERSION) {
    return true;
  }

  const state = PersistedCardsSchema.safeParse(envelope.data.state);
  if (!state.success) {
    console.error('Os dados salvos dos cartões não passaram pela validação.');
    return false;
  }

  return true;
}

const safeStateStorage: StateStorage = {
  getItem(name) {
    try {
      const value = globalThis.localStorage.getItem(name);
      if (value === null) return null;

      if (!isStoredDataValid(value)) {
        discardStoredData(name);
        return null;
      }

      return value;
    } catch (error) {
      logStorageFailure('ler', error);
      return null;
    }
  },
  setItem(name, value) {
    try {
      globalThis.localStorage.setItem(name, value);
    } catch (error) {
      logStorageFailure('salvar', error);
    }
  },
  removeItem(name) {
    try {
      globalThis.localStorage.removeItem(name);
    } catch (error) {
      logStorageFailure('remover', error);
    }
  },
};

function createCard(input: CardInput): CreditCard {
  const validatedInput = CardInputSchema.parse(input);
  const timestamp = new Date().toISOString();

  return CreditCardSchema.parse({
    ...validatedInput,
    id: globalThis.crypto.randomUUID(),
    color: validatedInput.color ?? DEFAULT_CARD_COLOR,
    createdAt: timestamp,
    updatedAt: timestamp,
  });
}

function findCard(cards: CreditCard[], id: string): CreditCard {
  const card = cards.find((item) => item.id === id);
  if (!card) throw new Error('Cartão não encontrado.');
  return card;
}

export function createCardsStore(storageName = CARDS_STORAGE_KEY) {
  const storage = createJSONStorage<PersistedCards>(() => safeStateStorage);

  return create<CardsStore>()(
    persist(
      (set, get) => ({
        cards: [],
        addCard(input) {
          const card = createCard(input);
          set((state) => ({ cards: [...state.cards, card] }));
          return card;
        },
        updateCard(id, input) {
          const currentCard = findCard(get().cards, id);
          const validatedInput = CardInputSchema.parse(input);
          const updatedCard = CreditCardSchema.parse({
            ...validatedInput,
            id: currentCard.id,
            color: validatedInput.color ?? currentCard.color,
            createdAt: currentCard.createdAt,
            updatedAt: new Date().toISOString(),
          });

          set((state) => ({
            cards: state.cards.map((card) => (card.id === id ? updatedCard : card)),
          }));
          return updatedCard;
        },
        removeCard(id) {
          findCard(get().cards, id);
          set((state) => ({ cards: state.cards.filter((card) => card.id !== id) }));
        },
        updateUsed(id, usedCents) {
          const currentCard = findCard(get().cards, id);
          const updatedCard = CreditCardSchema.parse({
            ...currentCard,
            usedCents: CreditCardSchema.shape.usedCents.parse(usedCents),
            updatedAt: new Date().toISOString(),
          });

          set((state) => ({
            cards: state.cards.map((card) => (card.id === id ? updatedCard : card)),
          }));
          return updatedCard;
        },
        replaceAll(cards) {
          const validatedCards = z.array(CreditCardSchema).parse(cards);
          set({ cards: validatedCards });
        },
      }),
      {
        name: storageName,
        version: CARDS_STORE_VERSION,
        storage,
        partialize: (state) => ({ cards: state.cards }),
        migrate: (persistedState, version) => {
          if (version > CARDS_STORE_VERSION) {
            console.error('Os dados dos cartões foram salvos por uma versão mais recente do app.');
            return { cards: [] };
          }

          const result = PersistedCardsSchema.safeParse(persistedState);
          if (!result.success) {
            console.error('Os dados antigos dos cartões não passaram pela validação.');
            return { cards: [] };
          }

          return result.data;
        },
        onRehydrateStorage: () => (_state, error) => {
          if (error) logStorageFailure('carregar', error);
        },
      },
    ),
  );
}

export const useCardsStore = createCardsStore();
