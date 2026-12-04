import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useToday } from './use-today';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('useToday', () => {
  it('updates the calendar date at midnight', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 3, 23, 59, 59));

    const { result } = renderHook(() => useToday());
    expect(result.current.getDate()).toBe(3);

    act(() => {
      vi.advanceTimersByTime(1_100);
    });

    expect(result.current.getDate()).toBe(4);
    expect(result.current.getMonth()).toBe(11);
  });
});
