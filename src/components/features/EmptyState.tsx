import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

type EmptyStateProps = {
  onAddCard: () => void;
};

export function EmptyState({ onAddCard }: EmptyStateProps) {
  return (
    <section className="empty-state" aria-labelledby="empty-state-title">
      <div className="empty-state__art" aria-hidden="true">
        <Icon name="credit-card" size={38} />
      </div>
      <h2 id="empty-state-title">Nenhum cartão ainda</h2>
      <p>Cadastre seu primeiro cartão para descobrir qual usar e acompanhar seu limite.</p>
      <Button type="button" icon="plus" onClick={onAddCard}>
        Cadastrar primeiro cartão
      </Button>
    </section>
  );
}
