import { useState } from 'react';
import type { CardInput, CreditCard } from '@/domain/types';
import { CardFormSheet } from '@/components/features/CardFormSheet';
import { CardList } from '@/components/features/CardList';
import { EmptyState } from '@/components/features/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatBRL } from '@/domain/money';
import { getUsagePercent } from '@/lib/card-usage';
import { useCardsStore } from '@/store/cards-store';

export function CardsPage() {
  const cards = useCardsStore((state) => state.cards);
  const addCard = useCardsStore((state) => state.addCard);
  const updateCard = useCardsStore((state) => state.updateCard);
  const removeCard = useCardsStore((state) => state.removeCard);
  const updateUsed = useCardsStore((state) => state.updateUsed);
  const [formOpen, setFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<CreditCard>();
  const [cardToRemove, setCardToRemove] = useState<CreditCard>();
  const totalLimitCents = cards.reduce((total, card) => total + card.limitCents, 0);
  const totalUsedCents = cards.reduce((total, card) => total + card.usedCents, 0);
  const usagePercent = Math.round(getUsagePercent(totalUsedCents, totalLimitCents));

  const openNewCard = () => {
    setEditingCard(undefined);
    setFormOpen(true);
  };

  const openEditCard = (card: CreditCard) => {
    setEditingCard(card);
    setFormOpen(true);
  };

  const saveCard = (input: CardInput) => {
    if (editingCard) updateCard(editingCard.id, input);
    else addCard(input);
    setFormOpen(false);
    setEditingCard(undefined);
  };

  const deleteCard = () => {
    if (!cardToRemove) return;
    removeCard(cardToRemove.id);
    setCardToRemove(undefined);
  };

  return (
    <>
      <header className="page-title-row">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Sua carteira</p>
          <h1>Meus cartões</h1>
          <p>
            {cards.length} {cards.length === 1 ? 'cartão cadastrado' : 'cartões cadastrados'}
          </p>
        </div>
        {cards.length > 0 ? (
          <Button
            type="button"
            className="button--icon"
            icon="plus"
            aria-label="Adicionar cartão"
            onClick={openNewCard}
          >
            <span className="visually-hidden">Adicionar cartão</span>
          </Button>
        ) : null}
      </header>

      {cards.length === 0 ? (
        <EmptyState onAddCard={openNewCard} />
      ) : (
        <>
          <section className="surface-card cards-summary" aria-labelledby="cards-summary-title">
            <h2 id="cards-summary-title">Resumo da carteira</h2>
            <dl className="cards-summary__amounts">
              <div>
                <dt>Total utilizado</dt>
                <dd>{formatBRL(totalUsedCents)}</dd>
              </div>
              <div>
                <dt>Limite total</dt>
                <dd>{formatBRL(totalLimitCents)}</dd>
              </div>
            </dl>
            <div className="cards-summary__usage">
              <span>Utilização total</span>
              <strong>{usagePercent}%</strong>
            </div>
            <ProgressBar
              usedCents={totalUsedCents}
              limitCents={totalLimitCents}
              label="Utilização total do limite de crédito"
            />
          </section>
          <CardList
            cards={cards}
            onEdit={openEditCard}
            onRemove={setCardToRemove}
            onUpdateUsed={updateUsed}
          />
        </>
      )}

      <CardFormSheet
        open={formOpen}
        card={editingCard}
        onClose={() => {
          setFormOpen(false);
          setEditingCard(undefined);
        }}
        onSave={saveCard}
      />
      <ConfirmDialog
        open={Boolean(cardToRemove)}
        title={`Excluir ${cardToRemove?.name ?? 'cartão'}?`}
        description="Este cartão será removido deste dispositivo. Esta ação não pode ser desfeita."
        confirmLabel="Excluir cartão"
        destructive
        onConfirm={deleteCard}
        onCancel={() => setCardToRemove(undefined)}
      />
    </>
  );
}
