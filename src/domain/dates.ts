const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

function assertDay(day: number): void {
  if (!Number.isInteger(day) || day < 1 || day > 31) {
    throw new RangeError('O dia deve ser um número inteiro entre 1 e 31.');
  }
}

function assertValidDate(date: Date): void {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Informe uma data válida.');
  }
}

function assertYearAndMonth(year: number, month: number): void {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError('O ano deve ser um número inteiro entre 1 e 9999.');
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError('O mês deve ser um número inteiro entre 1 e 12.');
  }
}

function createLocalDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

function daysInMonth(year: number, month: number): number {
  const date = new Date(0);
  date.setFullYear(year, month, 0);
  date.setHours(0, 0, 0, 0);
  return date.getDate();
}

function nextMonth(year: number, month: number): { year: number; month: number } {
  return month === 12 ? { year: year + 1, month: 1 } : { year, month: month + 1 };
}

function calendarDayNumber(date: Date): number {
  assertValidDate(date);
  const utcDate = new Date(0);
  utcDate.setUTCHours(0, 0, 0, 0);
  utcDate.setUTCFullYear(date.getFullYear(), date.getMonth(), date.getDate());
  return utcDate.getTime() / MILLISECONDS_PER_DAY;
}

export function clampDay(day: number, year: number, month: number): number {
  assertDay(day);
  assertYearAndMonth(year, month);
  return Math.min(day, daysInMonth(year, month));
}

export function daysBetween(from: Date, to: Date): number {
  return calendarDayNumber(to) - calendarDayNumber(from);
}

export function nextClosingDate(closingDay: number, today: Date): Date {
  assertDay(closingDay);
  assertValidDate(today);

  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const currentMonthClosingDate = createLocalDate(year, month, clampDay(closingDay, year, month));

  if (daysBetween(today, currentMonthClosingDate) > 0) {
    return currentMonthClosingDate;
  }

  const next = nextMonth(year, month);
  return createLocalDate(next.year, next.month, clampDay(closingDay, next.year, next.month));
}

export function nextDueDate(dueDay: number, closingDate: Date): Date {
  assertDay(dueDay);
  assertValidDate(closingDate);

  const year = closingDate.getFullYear();
  const month = closingDate.getMonth() + 1;
  const dueDateInClosingMonth = createLocalDate(year, month, clampDay(dueDay, year, month));

  if (daysBetween(closingDate, dueDateInClosingMonth) > 0) {
    return dueDateInClosingMonth;
  }

  const next = nextMonth(year, month);
  return createLocalDate(next.year, next.month, clampDay(dueDay, next.year, next.month));
}
