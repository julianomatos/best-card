import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PwaInstallPrompt } from './PwaInstallPrompt';
import type { BeforeInstallPromptEvent } from '@/lib/use-pwa-install';

afterEach(cleanup);

describe('PwaInstallPrompt', () => {
  it('offers installation after the browser signals it is available', async () => {
    const prompt = vi.fn().mockResolvedValue(undefined);
    const event = new Event('beforeinstallprompt', {
      cancelable: true,
    }) as BeforeInstallPromptEvent;
    event.prompt = prompt;
    Object.defineProperty(event, 'userChoice', {
      value: Promise.resolve({ outcome: 'accepted', platform: 'web' }),
    });

    render(<PwaInstallPrompt />);
    act(() => window.dispatchEvent(event));

    expect(event.defaultPrevented).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Instalar aplicativo' }));
    await waitFor(() => expect(prompt).toHaveBeenCalledOnce());
    expect(screen.queryByRole('button', { name: 'Instalar aplicativo' })).toBeNull();
  });
});
