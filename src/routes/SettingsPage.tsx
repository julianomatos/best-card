import { useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router';
import { exportBackup, importBackup } from '@/lib/backup';
import { resetThemePreference, type ThemePreference } from '@/lib/theme';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useThemePreference } from '@/components/theme-context';
import { useCardsStore } from '@/store/cards-store';

export function SettingsPage() {
  const cards = useCardsStore((state) => state.cards);
  const replaceAll = useCardsStore((state) => state.replaceAll);
  const { preference, setPreference } = useThemePreference();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const downloadBackup = () => {
    try {
      const backup = exportBackup(cards);
      const objectUrl = URL.createObjectURL(
        new Blob([backup], { type: 'application/json;charset=utf-8' }),
      );
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `best-card-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
      setNotice('Backup exportado. Guarde o arquivo em um local seguro.');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Não foi possível exportar o backup.');
    }
  };

  const handleBackupFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      const result = importBackup(await file.text(), (importedCount) =>
        window.confirm(
          `Substituir ${cards.length} cartões pelos ${importedCount} do backup? Esta ação não pode ser desfeita.`,
        ),
      );

      if (result.status === 'imported') {
        replaceAll(result.cards);
        setNotice(`Backup importado. ${result.cards.length} cartões foram restaurados.`);
      } else {
        setNotice('Importação cancelada.');
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Não foi possível importar o backup.');
    } finally {
      input.value = '';
    }
  };

  const selectTheme = (theme: ThemePreference) => {
    setPreference(theme);
    setNotice(`Tema ${themeLabel(theme).toLocaleLowerCase('pt-BR')} selecionado.`);
  };

  const deleteAllData = () => {
    replaceAll([]);
    resetThemePreference();
    setPreference('system');
    setDeleteOpen(false);
    setNotice('Todos os cartões foram apagados deste dispositivo.');
    navigate('/');
  };

  return (
    <>
      <header className="page-intro">
        <p className="page-intro__eyebrow">Preferências</p>
        <h1>Configurações</h1>
        <p>Ajuste o aplicativo e gerencie seus dados locais.</p>
      </header>

      <section className="surface-card" aria-labelledby="theme-title">
        <h2 id="theme-title">Aparência</h2>
        <fieldset className="theme-selector">
          <legend className="visually-hidden">Tema do aplicativo</legend>
          {(['light', 'dark', 'system'] as const).map((theme) => (
            <label
              key={theme}
              className={preference === theme ? 'theme-option is-selected' : 'theme-option'}
            >
              <input
                type="radio"
                name="theme"
                value={theme}
                checked={preference === theme}
                onChange={() => selectTheme(theme)}
              />
              <span>{themeLabel(theme)}</span>
            </label>
          ))}
        </fieldset>
      </section>

      <section className="surface-card settings-backup" aria-labelledby="backup-title">
        <h2 id="backup-title">Backup local</h2>
        <p>Exporte uma cópia ou restaure cartões de um arquivo JSON.</p>
        <Button type="button" variant="secondary" icon="download" onClick={downloadBackup}>
          Exportar backup (JSON)
        </Button>
        <Button
          type="button"
          variant="secondary"
          icon="upload"
          onClick={() => fileInputRef.current?.click()}
        >
          Importar backup
        </Button>
        <input
          ref={fileInputRef}
          className="visually-hidden"
          type="file"
          accept="application/json,.json"
          aria-label="Selecionar arquivo de backup JSON"
          onChange={handleBackupFile}
        />
      </section>

      <section className="privacy-note" aria-label="Privacidade">
        <Icon name="shield" />
        <p>
          Seus dados ficam apenas neste dispositivo. Não armazenamos número, CVV ou validade do
          cartão, e não enviamos seus dados pela rede.
        </p>
      </section>

      <section className="settings-danger" aria-label="Zona de perigo">
        <Button
          type="button"
          variant="danger"
          className="button--full"
          icon="trash"
          onClick={() => setDeleteOpen(true)}
        >
          Apagar todos os dados
        </Button>
      </section>

      {notice ? (
        <p className="settings-notice" role="status" aria-live="polite">
          {notice}
        </p>
      ) : null}

      <ConfirmDialog
        open={deleteOpen}
        title="Apagar todos os dados?"
        description="Todos os cartões serão apagados permanentemente deste dispositivo."
        confirmLabel="Apagar dados"
        destructive
        onConfirm={deleteAllData}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}

function themeLabel(theme: ThemePreference): string {
  if (theme === 'light') return 'Claro';
  if (theme === 'dark') return 'Escuro';
  return 'Sistema';
}
