import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { useCardsStore } from '@/store/cards-store';

beforeEach(() => {
  useCardsStore.getState().replaceAll([]);
});

afterEach(cleanup);

describe('app routes and card setup', () => {
  it('shows the empty state on the home route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Qual cartão usar hoje?' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Nenhum cartão ainda' })).toBeTruthy();
  });

  it('creates a card from the home empty state', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar primeiro cartão' }));
    fireEvent.change(screen.getByLabelText('Nome do cartão'), { target: { value: 'Nubank' } });
    fireEvent.change(screen.getByLabelText(/^Limite/), { target: { value: '500000' } });
    expect(screen.getByLabelText(/^Limite/)).toHaveProperty('value', '5.000,00');
    fireEvent.click(screen.getByRole('button', { name: 'Salvar cartão' }));

    await waitFor(() => {
      expect(useCardsStore.getState().cards).toHaveLength(1);
    });
    expect(screen.getByText('Nubank')).toBeTruthy();
    expect(screen.getByText('Melhor cartão hoje')).toBeTruthy();
  });

  it('redirects an unknown card detail to the card list', async () => {
    render(
      <MemoryRouter initialEntries={['/cartoes/nao-existe']}>
        <App />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Meus cartões' })).toBeTruthy();
    });
  });
});
