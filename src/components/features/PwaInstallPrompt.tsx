import { usePwaInstall } from '@/lib/use-pwa-install';
import { Button } from '@/components/ui/Button';

export function PwaInstallPrompt() {
  const { canInstall, isInstalled, isIos, promptInstall } = usePwaInstall();

  if (isInstalled) return null;

  if (canInstall) {
    return (
      <aside className="pwa-prompt" aria-label="Instalar Best Card">
        <p>Tenha o Best Card à mão, mesmo quando estiver sem conexão.</p>
        <Button type="button" variant="secondary" onClick={promptInstall}>
          Instalar aplicativo
        </Button>
      </aside>
    );
  }

  if (isIos) {
    return (
      <p className="pwa-prompt pwa-prompt--hint" role="note">
        Para instalar no iPhone ou iPad, toque em Compartilhar e escolha “Adicionar à Tela de
        Início”.
      </p>
    );
  }

  return null;
}
