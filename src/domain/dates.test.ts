import { describe, expect, it } from 'vitest';
import { clampDay, daysBetween, nextClosingDate, nextDueDate } from './dates';

const localDate = (year: number, month: number, day: number) => new Date(year, month - 1, day);

describe('clampDay', () => {
  it.each([
    [31, 2025, 2, 28],
    [31, 2024, 2, 29],
    [30, 2025, 2, 28],
    [29, 2024, 2, 29],
    [29, 2025, 2, 28],
  ])('limita o dia %i para %i/%i', (day, year, month, expected) => {
    expect(clampDay(day, year, month)).toBe(expected);
  });
});

describe('nextClosingDate', () => {
  it('retorna o fechamento do mês atual se ainda estiver por vir', () => {
    expect(nextClosingDate(31, localDate(2025, 2, 27))).toEqual(localDate(2025, 2, 28));
  });

  it('usa o próximo mês quando o fechamento de fevereiro já ocorreu ou é hoje', () => {
    expect(nextClosingDate(31, localDate(2025, 2, 28))).toEqual(localDate(2025, 3, 31));
    expect(nextClosingDate(29, localDate(2024, 2, 29))).toEqual(localDate(2024, 3, 29));
  });

  it('avança de dezembro para janeiro do ano seguinte', () => {
    expect(nextClosingDate(5, localDate(2026, 12, 10))).toEqual(localDate(2027, 1, 5));
  });
});

describe('nextDueDate', () => {
  it('mantém o vencimento no mês do fechamento quando ocorre depois dele', () => {
    expect(nextDueDate(15, localDate(2026, 1, 5))).toEqual(localDate(2026, 1, 15));
  });

  it('avança o vencimento para o mês seguinte quando ocorre antes ou no fechamento', () => {
    expect(nextDueDate(5, localDate(2026, 1, 28))).toEqual(localDate(2026, 2, 5));
    expect(nextDueDate(28, localDate(2026, 1, 28))).toEqual(localDate(2026, 2, 28));
  });

  it('não retorna um vencimento de fevereiro igual ao fechamento após clamp', () => {
    expect(nextDueDate(31, localDate(2025, 2, 28))).toEqual(localDate(2025, 3, 31));
  });
});

describe('daysBetween', () => {
  it('conta dias de calendário sem considerar a hora', () => {
    expect(daysBetween(new Date(2026, 11, 10, 23), new Date(2027, 0, 15, 1))).toBe(36);
  });
});
