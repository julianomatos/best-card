import { describe, expect, it } from 'vitest';
import { computeCycle, rankCards } from './recommend';
import type { CreditCard } from './types';

const today = new Date(2026, 11, 10);

function card(
  name: string,
  closingDay: number,
  dueDay: number,
  limitCents = 100_000,
  usedCents = 0,
): CreditCard {
  return {
    id: name,
    name,
    color: '#4f46e5',
    closingDay,
    dueDay,
    limitCents,
    usedCents,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

describe('computeCycle', () => {
  it('calcula fechamento e vencimento estritamente após hoje', () => {
    const cycle = computeCycle(card('Cartão', 10, 5), today);

    expect(cycle.closingDate).toEqual(new Date(2027, 0, 10));
    expect(cycle.dueDate).toEqual(new Date(2027, 1, 5));
    expect(cycle.daysToClose).toBe(31);
    expect(cycle.daysToPay).toBe(57);
  });

  it('usa a próxima fatura quando hoje é o dia do fechamento', () => {
    const cycle = computeCycle(card('Cartão', 10, 15), today);

    expect(cycle.closingDate).toEqual(new Date(2027, 0, 10));
    expect(cycle.dueDate).toEqual(new Date(2027, 0, 15));
    expect(cycle.isClosingDay).toBe(true);
    expect(cycle.isBestPurchaseDay).toBe(false);
  });

  it('identifica o dia seguinte ao fechamento como melhor dia de compra', () => {
    const cycle = computeCycle(card('Cartão', 5, 15), new Date(2026, 11, 6));

    expect(cycle.isBestPurchaseDay).toBe(true);
    expect(cycle.daysToPay).toBe(40);
  });

  it('identifica o melhor dia após um fechamento limitado pelo fim de fevereiro', () => {
    const cycle = computeCycle(card('Cartão', 31, 15), new Date(2025, 2, 1));

    expect(cycle.isBestPurchaseDay).toBe(true);
  });
});

describe('rankCards', () => {
  it('reproduz o exemplo da especificação: A paga em 36 dias e B em 29', () => {
    const ranked = rankCards([card('A', 5, 15), card('B', 28, 8)], today);

    expect(ranked.map(({ card: item, daysToPay }) => [item.name, daysToPay])).toEqual([
      ['A', 36],
      ['B', 29],
    ]);
  });

  it('ordena empates por limite disponível e depois pelo nome', () => {
    const ranked = rankCards(
      [
        card('Zulu', 28, 8, 200_000, 100_000),
        card('Beta', 28, 8, 300_000, 100_000),
        card('Alfa', 28, 8, 300_000, 100_000),
      ],
      today,
    );

    expect(ranked.map(({ card: item }) => item.name)).toEqual(['Alfa', 'Beta', 'Zulu']);
  });

  it('prioriza cartões elegíveis e mantém os inelegíveis como alternativas sinalizadas', () => {
    const ranked = rankCards(
      [card('Sem limite', 5, 15, 100_000, 100_000), card('Disponível', 28, 8)],
      today,
      1,
    );

    expect(ranked.map(({ card: item, eligible }) => [item.name, eligible])).toEqual([
      ['Disponível', true],
      ['Sem limite', false],
    ]);
  });

  it('considera apenas limite disponível positivo quando não há valor de compra', () => {
    const ranked = rankCards(
      [card('Esgotado', 5, 15, 100_000, 100_000), card('Disponível', 28, 8, 100_000, 99_999)],
      today,
    );

    expect(ranked.map(({ card: item, eligible }) => [item.name, eligible])).toEqual([
      ['Disponível', true],
      ['Esgotado', false],
    ]);
  });

  it('retorna lista vazia quando não há cartões', () => {
    expect(rankCards([], today)).toEqual([]);
  });
});
