import { clampDay, daysBetween, nextClosingDate, nextDueDate } from './dates';
import type { CardCycle, CreditCard, RankedCard } from './types';

export const PURCHASE_ON_CLOSING_DAY_GOES_TO_NEXT = true;

function closingDateForPurchase(closingDay: number, today: Date): Date {
  if (PURCHASE_ON_CLOSING_DAY_GOES_TO_NEXT) {
    return nextClosingDate(closingDay, today);
  }

  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();
  const closingToday = clampDay(closingDay, currentYear, currentMonth) === today.getDate();

  return closingToday
    ? new Date(currentYear, currentMonth - 1, today.getDate())
    : nextClosingDate(closingDay, today);
}

export function computeCycle(card: CreditCard, today: Date): CardCycle {
  const closingDate = closingDateForPurchase(card.closingDay, today);
  const dueDate = nextDueDate(card.dueDay, closingDate);
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();
  const previousDay = new Date(today);
  previousDay.setDate(previousDay.getDate() - 1);
  const previousMonth = previousDay.getMonth() + 1;
  const previousYear = previousDay.getFullYear();

  return {
    closingDate,
    dueDate,
    daysToClose: daysBetween(today, closingDate),
    daysToPay: daysBetween(today, dueDate),
    isClosingDay: clampDay(card.closingDay, currentYear, currentMonth) === today.getDate(),
    isBestPurchaseDay:
      previousYear >= 1 &&
      clampDay(card.closingDay, previousYear, previousMonth) === previousDay.getDate(),
  };
}

export function rankCards(cards: CreditCard[], today: Date, purchaseCents?: number): RankedCard[] {
  if (purchaseCents !== undefined && (!Number.isSafeInteger(purchaseCents) || purchaseCents < 0)) {
    throw new RangeError('O valor da compra deve ser um inteiro não negativo em centavos.');
  }

  return cards
    .map((card) => {
      const availableCents = card.limitCents - card.usedCents;
      const eligible =
        purchaseCents === undefined ? availableCents > 0 : availableCents >= purchaseCents;

      return {
        card,
        availableCents,
        eligible,
        ...computeCycle(card, today),
      };
    })
    .sort(
      (a, b) =>
        Number(b.eligible) - Number(a.eligible) ||
        b.daysToPay - a.daysToPay ||
        b.availableCents - a.availableCents ||
        a.card.name.localeCompare(b.card.name, 'pt-BR'),
    );
}
