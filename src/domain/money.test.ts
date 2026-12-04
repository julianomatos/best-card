import { describe, expect, it } from 'vitest';
import { formatBRL, parseBRLToCents } from './money';

describe('parseBRLToCents', () => {
  it.each([
    ['R$ 1.234,56', 123456],
    ['1234,5', 123450],
    ['1.234', 123400],
    ['0,01', 1],
    ['  ', null],
  ])('converte %s para centavos', (input, expected) => {
    expect(parseBRLToCents(input)).toBe(expected);
  });

  it.each(['1.23', '1,234', '-1,00', '12.34.56', 'R$'])('rejeita o valor inválido %s', (input) => {
    expect(() => parseBRLToCents(input)).toThrow(TypeError);
  });

  it('rejeita valores que excedem o inteiro seguro', () => {
    expect(() => parseBRLToCents('90071992547410,00')).toThrow(RangeError);
  });
});

describe('formatBRL', () => {
  it('formata centavos como moeda brasileira', () => {
    expect(formatBRL(123456)).toBe('R$\u00a01.234,56');
  });

  it('formata saldos negativos e rejeita valores não inteiros', () => {
    expect(formatBRL(-100)).toBe('-R$\u00a01,00');
    expect(() => formatBRL(1.5)).toThrow(RangeError);
  });
});
