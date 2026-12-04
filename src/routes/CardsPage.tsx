import { useState } from 'react';
import type { CardInput, CreditCard } from '@/domain/types';
import { CardFormSheet } from '@/components/features/CardFormSheet';
import { CardList } from '@/components/features/CardList';
import { EmptyState } from '@/components/features/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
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
        <CardList
          cards={cards}
          onEdit={openEditCard}
          onRemove={setCardToRemove}
          onUpdateUsed={updateUsed}
        />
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
