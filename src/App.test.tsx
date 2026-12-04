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

  it('shows aggregated used and total limits on the card list', () => {
    useCardsStore.getState().addCard({
      name: 'Cartão A',
      closingDay: 10,
      dueDay: 20,
      limitCents: 500000,
      usedCents: 150000,
    });
    useCardsStore.getState().addCard({
      name: 'Cartão B',
      closingDay: 15,
      dueDay: 25,
      limitCents: 1000000,
      usedCents: 173456,
    });

    render(
      <MemoryRouter initialEntries={['/cartoes']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Resumo da carteira' })).toBeTruthy();
    expect(screen.getByText(/3\.234,56/)).toBeTruthy();
    expect(screen.getByText(/15\.000,00/)).toBeTruthy();
    expect(screen.getByText('22%')).toBeTruthy();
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
