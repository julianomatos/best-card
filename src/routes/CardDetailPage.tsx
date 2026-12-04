import { useState } from 'react';
import { Link, Navigate, useNavigate, useOutletContext, useParams } from 'react-router';
import { daysBetween, nextClosingDate, nextDueDate } from '@/domain/dates';
import { formatBRL } from '@/domain/money';
import { computeCycle } from '@/domain/recommend';
import type { CardInput, CreditCard } from '@/domain/types';
import { CardFormSheet } from '@/components/features/CardFormSheet';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { getUsagePercent } from '@/lib/card-usage';
import type { AppOutletContext } from '@/App';
import { useCardsStore } from '@/store/cards-store';
import { getCardPalette } from '@/lib/card-palette';

function shortDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
}

function nextThreeCycles(card: CreditCard, today: Date) {
  const cycles: { closingDate: Date; dueDate: Date }[] = [];
  let cursor = today;

  for (let index = 0; index < 3; index += 1) {
    const closingDate = nextClosingDate(card.closingDay, cursor);
    cycles.push({ closingDate, dueDate: nextDueDate(card.dueDay, closingDate) });
    cursor = closingDate;
  }

  return cycles;
}

export function CardDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { today } = useOutletContext<AppOutletContext>();
  const card = useCardsStore((state) => state.cards.find((item) => item.id === id));
  const updateCard = useCardsStore((state) => state.updateCard);
  const removeCard = useCardsStore((state) => state.removeCard);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!card) return <Navigate to="/cartoes" replace />;

  const cycle = computeCycle(card, today);
  const upcomingCycles = nextThreeCycles(card, today);
  const palette = getCardPalette(card.color);
  const usagePercent = getUsagePercent(card.usedCents, card.limitCents);

  const saveCard = (input: CardInput) => {
    updateCard(card.id, input);
    setFormOpen(false);
  };

  const deleteCard = () => {
    removeCard(card.id);
    navigate('/cartoes', { replace: true });
  };

  return (
    <>
      <header className="detail-heading">
        <Link to="/cartoes" className="icon-link" aria-label="Voltar para meus cartões">
          <Icon name="arrow-left" />
        </Link>
        <h1>{card.name}</h1>
        <Button
          type="button"
          variant="ghost"
          className="button--icon"
          aria-label={`Editar ${card.name}`}
          onClick={() => setFormOpen(true)}
        >
          <Icon name="edit" />
        </Button>
      </header>

      <section
        className="detail-hero"
        style={{ background: `linear-gradient(135deg, ${palette.value}, ${palette.deep})` }}
      >
        <Badge>Melhor opção hoje</Badge>
        <div>
          <p className="detail-hero__days">{cycle.daysToPay} dias</p>
          <p>para pagar comprando hoje</p>
        </div>
        <div className="detail-hero__amounts">
          <div>
            <span>Disponível</span>
            <strong>{formatBRL(card.limitCents - card.usedCents)}</strong>
          </div>
          <div>
            <span>Limite total</span>
            <strong>{formatBRL(card.limitCents)}</strong>
          </div>
        </div>
      </section>

      <section className="surface-card" aria-labelledby="timeline-title">
        <h2 id="timeline-title">Ciclo atual</h2>
        <div className="cycle-timeline">
          <div className="cycle-timeline__step">
            <span className="cycle-timeline__dot cycle-timeline__dot--today" />
            <strong>Hoje</strong>
            <span>{shortDate(today)}</span>
            <small>Compra</small>
          </div>
          <div className="cycle-timeline__step">
            <span className="cycle-timeline__dot cycle-timeline__dot--closing" />
            <strong>Fechamento</strong>
            <span>{shortDate(cycle.closingDate)}</span>
            <small>em {cycle.daysToClose} dias</small>
          </div>
          <div className="cycle-timeline__step">
            <span className="cycle-timeline__dot cycle-timeline__dot--due" />
            <strong>Vencimento</strong>
            <span>{shortDate(cycle.dueDate)}</span>
            <small>em {cycle.daysToPay} dias</small>
          </div>
        </div>
      </section>

      <section className="surface-card" aria-labelledby="usage-title">
        <div className="section-heading">
          <h2 id="usage-title">Uso do limite</h2>
          <Badge variant={usagePercent > 90 ? 'danger' : usagePercent >= 70 ? 'warning' : 'good'}>
            {Math.round(usagePercent)}% usado
          </Badge>
        </div>
        <ProgressBar
          usedCents={card.usedCents}
          limitCents={card.limitCents}
          label={`Limite usado de ${card.name}: ${Math.round(usagePercent)}%`}
        />
        <p className="muted-copy">
          {formatBRL(card.usedCents)} usado de {formatBRL(card.limitCents)}
        </p>
      </section>

      <section className="surface-card" aria-labelledby="next-dates-title">
        <h2 id="next-dates-title">Próximas datas</h2>
        <ol className="upcoming-cycles">
          {upcomingCycles.map((item, index) => (
            <li key={item.closingDate.toISOString()}>
              <div>
                <strong>Ciclo {index + 1}</strong>
                <span>
                  Fecha em {daysBetween(today, item.closingDate)} dias ·{' '}
                  {shortDate(item.closingDate)}
                </span>
              </div>
              <Badge variant={index === 0 ? 'good' : 'neutral'}>
                Vence {shortDate(item.dueDate)}
              </Badge>
            </li>
          ))}
        </ol>
      </section>

      <Button
        type="button"
        variant="danger"
        className="button--full"
        icon="trash"
        onClick={() => setDeleteOpen(true)}
      >
        Excluir cartão
      </Button>

      <CardFormSheet
        open={formOpen}
        card={card}
        onClose={() => setFormOpen(false)}
        onSave={saveCard}
      />
      <ConfirmDialog
        open={deleteOpen}
        title={`Excluir ${card.name}?`}
        description="Este cartão será removido deste dispositivo. Esta ação não pode ser desfeita."
        confirmLabel="Excluir cartão"
        destructive
        onConfirm={deleteCard}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
