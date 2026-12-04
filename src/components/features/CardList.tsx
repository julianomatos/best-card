import type { CreditCard } from '@/domain/types';
import { CardItem } from './CardItem';

type CardListProps = {
  cards: CreditCard[];
  onEdit: (card: CreditCard) => void;
  onRemove: (card: CreditCard) => void;
  onUpdateUsed: (id: string, usedCents: number) => void;
};

export function CardList({ cards, onEdit, onRemove, onUpdateUsed }: CardListProps) {
  return (
    <div className="card-list">
      {cards.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          onEdit={onEdit}
          onRemove={onRemove}
          onUpdateUsed={onUpdateUsed}
        />
      ))}
    </div>
  );
}
