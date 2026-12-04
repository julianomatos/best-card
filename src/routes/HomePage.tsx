import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { formatBRL } from '@/domain/money';
import { rankCards } from '@/domain/recommend';
import type { CardInput, RankedCard } from '@/domain/types';
import { BestCardHero } from '@/components/features/BestCardHero';
import { CardFormSheet } from '@/components/features/CardFormSheet';
import { EmptyState } from '@/components/features/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { Icon } from '@/components/ui/Icon';
import { useCardsStore } from '@/store/cards-store';
import { useOutletContext } from 'react-router';
import type { AppOutletContext } from '@/App';
import { getCardPalette } from '@/lib/card-palette';

function AlternativeCard({ item }: { item: RankedCard }) {
  const palette = getCardPalette(item.card.color);

  return (
    <article className={`alternative-card ${item.eligible ? '' : 'alternative-card--unavailable'}`}>
      <Link to={`/cartoes/${item.card.id}`} className="alternative-card__main">
        <span className="alternative-card__name">
          <span
            className="card-item__dot"
            style={{ backgroundColor: palette.value }}
            aria-hidden="true"
          />
          {item.card.name}
        </span>
        <strong>{item.eligible ? `Paga em ${item.daysToPay} dias` : 'Limite insuficiente'}</strong>
      </Link>
      <div className="alternative-card__meta">
        <span>Fecha em {item.daysToClose} dias</span>
        <span>Disponível {formatBRL(item.availableCents)}</span>
      </div>
      {!item.eligible ? <Badge variant="warning">Não disponível para esta compra</Badge> : null}
    </article>
  );
}

export function HomePage() {
  const cards = useCardsStore((state) => state.cards);
  const addCard = useCardsStore((state) => state.addCard);
  const { today } = useOutletContext<AppOutletContext>();
  const [purchaseCents, setPurchaseCents] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const ranking = useMemo(
    () => rankCards(cards, today, purchaseCents ?? undefined),
    [cards, today, purchaseCents],
  );
  const recommendation = ranking.find((item) => item.eligible) ?? null;
  const alternatives = recommendation
    ? ranking.filter((item) => item.card.id !== recommendation.card.id)
    : ranking;

  const saveCard = (input: CardInput) => {
    addCard(input);
    setFormOpen(false);
  };

  return (
    <>
      <header className="page-intro">
        <p className="page-intro__eyebrow">
          {today.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </p>
        <h1>Qual cartão usar hoje?</h1>
        <p>Encontre o maior prazo até o pagamento.</p>
      </header>

      {cards.length === 0 ? (
        <EmptyState onAddCard={() => setFormOpen(true)} />
      ) : (
        <>
          {recommendation ? (
            <BestCardHero recommendation={recommendation} />
          ) : (
            <section className="availability-message" role="status" aria-live="polite">
              <span className="availability-message__icon" aria-hidden="true">
                <Icon name="wallet" />
              </span>
              <div>
                <h2>Nenhum cartão com limite disponível</h2>
                <p>Confira o limite usado ou informe outro valor de compra.</p>
              </div>
            </section>
          )}

          <section aria-label="Simular valor da compra" className="purchase-simulator">
            <CurrencyInput
              label="Valor da compra (opcional)"
              value={purchaseCents}
              onValueChange={setPurchaseCents}
              hint="Mostramos só cartões com limite suficiente."
            />
          </section>

          {alternatives.length > 0 ? (
            <section className="page-section" aria-labelledby="alternatives-title">
              <div className="section-heading">
                <h2 id="alternatives-title">
                  {recommendation ? 'Outras opções' : 'Cartões cadastrados'}
                </h2>
                <span>{alternatives.length}</span>
              </div>
              <div className="alternative-list">
                {alternatives.map((item) => (
                  <AlternativeCard key={item.card.id} item={item} />
                ))}
              </div>
            </section>
          ) : (
            <p className="muted-copy">Este é seu único cartão cadastrado.</p>
          )}

          <Button type="button" variant="secondary" icon="plus" onClick={() => setFormOpen(true)}>
            Adicionar cartão
          </Button>
        </>
      )}

      <CardFormSheet open={formOpen} onClose={() => setFormOpen(false)} onSave={saveCard} />
    </>
  );
}
