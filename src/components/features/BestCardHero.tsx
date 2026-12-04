import { Link } from 'react-router';
import { formatBRL } from '@/domain/money';
import type { RankedCard } from '@/domain/types';
import { getCardPalette } from '@/lib/card-palette';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';

type BestCardHeroProps = {
  recommendation: RankedCard;
};

export function BestCardHero({ recommendation }: BestCardHeroProps) {
  const palette = getCardPalette(recommendation.card.color);
  const closingLabel =
    recommendation.daysToClose === 1
      ? 'Fecha amanhã'
      : recommendation.isClosingDay
        ? 'Fecha hoje · próxima fatura'
        : `Fecha em ${recommendation.daysToClose} dias`;

  return (
    <section aria-labelledby="best-card-title">
      <h2 id="best-card-title" className="section-title">
        Melhor cartão hoje
      </h2>
      <Link
        to={`/cartoes/${recommendation.card.id}`}
        className="hero-card"
        style={{ background: `linear-gradient(135deg, ${palette.value}, ${palette.deep})` }}
        aria-label={`${recommendation.card.name}, paga em ${recommendation.daysToPay} dias`}
        aria-live="polite"
      >
        <div className="hero-card__eyebrow">
          <span>Use hoje</span>
          <Icon name="credit-card" size={22} />
        </div>
        <p className="hero-card__name">{recommendation.card.name}</p>
        <p className="hero-card__days">{recommendation.daysToPay} dias</p>
        <p className="hero-card__caption">
          para pagar · vence em{' '}
          {recommendation.dueDate.toLocaleDateString('pt-BR', {
            day: 'numeric',
            month: 'short',
          })}
        </p>
        <div className="hero-card__badges">
          <Badge>{closingLabel}</Badge>
          <Badge>Disponível {formatBRL(recommendation.availableCents)}</Badge>
          {recommendation.isBestPurchaseDay ? <Badge>Melhor dia de compra</Badge> : null}
        </div>
      </Link>
    </section>
  );
}
