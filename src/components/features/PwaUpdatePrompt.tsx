import { useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Button } from '@/components/ui/Button';

export function PwaUpdatePrompt() {
  const [updateError, setUpdateError] = useState('');
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({ immediate: true });

  const applyUpdate = async () => {
    setUpdateError('');
    try {
      await updateServiceWorker(true);
    } catch {
      setUpdateError('Não foi possível atualizar agora. Tente novamente mais tarde.');
    }
  };

  if (!needRefresh && !updateError) return null;

  return (
    <aside className="pwa-update" role="status" aria-live="polite">
      <span>{updateError || 'Nova versão disponível.'}</span>
      {needRefresh ? (
        <Button type="button" variant="secondary" onClick={applyUpdate}>
          Atualizar
        </Button>
      ) : null}
    </aside>
  );
}
