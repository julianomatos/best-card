import { useState } from 'react';
import { Link } from 'react-router';
import type { CreditCard } from '@/domain/types';
import { formatBRL } from '@/domain/money';
import { getCardPalette } from '@/lib/card-palette';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { getUsagePercent } from '@/lib/card-usage';
import { Sheet } from '@/components/ui/Sheet';

type CardItemProps = {
  card: CreditCard;
  onEdit: (card: CreditCard) => void;
  onRemove: (card: CreditCard) => void;
  onUpdateUsed: (id: string, usedCents: number) => void;
};

export function CardItem({ card, onEdit, onRemove, onUpdateUsed }: CardItemProps) {
  const [editingUsed, setEditingUsed] = useState(false);
  const [usedCents, setUsedCents] = useState<number | null>(null);
  const [error, setError] = useState('');
  const palette = getCardPalette(card.color);
  const usagePercent = getUsagePercent(card.usedCents, card.limitCents);
  const usageVariant = usagePercent > 90 ? 'danger' : usagePercent >= 70 ? 'warning' : 'good';

  const saveUsed = () => {
    try {
      onUpdateUsed(card.id, usedCents ?? 0);
      setEditingUsed(false);
      setError('');
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Não foi possível atualizar o valor usado.',
      );
    }
  };

  return (
    <>
      <article className="card-item">
        <header className="card-item__header">
          <Link to={`/cartoes/${card.id}`} className="card-item__identity">
            <span
              className="card-item__dot"
              style={{ backgroundColor: palette.value }}
              aria-hidden="true"
            />
            <span>
              <strong>{card.name}</strong>
              <small>
                Fecha dia {card.closingDay} · Vence dia {card.dueDay}
              </small>
            </span>
          </Link>
          <div className="card-item__actions">
            <Button
              type="button"
              variant="ghost"
              className="button--icon"
              aria-label={`Editar ${card.name}`}
              onClick={() => onEdit(card)}
            >
              <Icon name="edit" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="button--icon button--danger-text"
              aria-label={`Excluir ${card.name}`}
              onClick={() => onRemove(card)}
            >
              <Icon name="trash" />
            </Button>
          </div>
        </header>

        <div className="card-item__usage">
          <div className="card-item__usage-copy">
            <span>
              Usado {formatBRL(card.usedCents)} de {formatBRL(card.limitCents)}
            </span>
            <Badge variant={usageVariant}>{Math.round(usagePercent)}% usado</Badge>
          </div>
          <ProgressBar
            usedCents={card.usedCents}
            limitCents={card.limitCents}
            label={`Limite usado de ${card.name}: ${Math.round(usagePercent)}%`}
          />
        </div>

        <footer className="card-item__footer">
          <p>Disponível {formatBRL(card.limitCents - card.usedCents)}</p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setUsedCents(card.usedCents);
              setEditingUsed(true);
            }}
          >
            Atualizar usado
          </Button>
        </footer>
      </article>

      <Sheet
        open={editingUsed}
        title={`Atualizar usado · ${card.name}`}
        onClose={() => setEditingUsed(false)}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setEditingUsed(false)}>
              Cancelar
            </Button>
            <Button type="button" onClick={saveUsed}>
              Salvar
            </Button>
          </>
        }
      >
        <CurrencyInput
          label="Novo total utilizado"
          value={usedCents}
          onValueChange={setUsedCents}
          hint="O valor usado pode exceder o limite do cartão."
        />
        {error ? (
          <p className="field__error" role="alert">
            {error}
          </p>
        ) : null}
      </Sheet>
    </>
  );
}
