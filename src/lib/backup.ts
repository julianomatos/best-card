import { z } from 'zod';
import { CreditCardSchema, type CreditCard } from '@/domain/types';

const BACKUP_VERSION = 1;

const BackupSchema = z.object({
  version: z.literal(BACKUP_VERSION, { error: 'A versão deste backup não é compatível.' }),
  cards: z.array(CreditCardSchema),
});

export type BackupImportResult =
  { status: 'cancelled' } | { status: 'imported'; cards: CreditCard[] };

export function exportBackup(cards: CreditCard[]): string {
  const backup = BackupSchema.parse({ version: BACKUP_VERSION, cards });
  return JSON.stringify(backup, null, 2);
}

export function importBackup(
  json: string,
  confirmOverwrite: (importedCardCount: number) => boolean,
): BackupImportResult {
  let decoded: unknown;
  try {
    decoded = JSON.parse(json);
  } catch (error) {
    throw new Error('O arquivo de backup não contém um JSON válido.', { cause: error });
  }

  const result = BackupSchema.safeParse(decoded);
  if (!result.success) {
    throw new Error('O arquivo de backup é inválido ou contém cartões incompatíveis.');
  }

  if (!confirmOverwrite(result.data.cards.length)) {
    return { status: 'cancelled' };
  }

  return { status: 'imported', cards: result.data.cards };
}
