import type { CardInput, CreditCard } from '@/domain/types';
import { CardForm } from './CardForm';
import { Sheet } from '@/components/ui/Sheet';

type CardFormSheetProps = {
  open: boolean;
  card?: CreditCard;
  onClose: () => void;
  onSave: (input: CardInput) => void;
};

export function CardFormSheet({ open, card, onClose, onSave }: CardFormSheetProps) {
  return (
    <Sheet open={open} title={card ? 'Editar cartão' : 'Adicionar cartão'} onClose={onClose}>
      <CardForm card={card} onSave={onSave} onCancel={onClose} />
    </Sheet>
  );
}
