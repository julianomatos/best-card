import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CardInputSchema, type CardInput, type CreditCard } from '@/domain/types';
import { CARD_COLOR_PALETTE, getCardPalette } from '@/lib/card-palette';
import { formatBRL } from '@/domain/money';
import { Button } from '@/components/ui/Button';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { DayPicker } from '@/components/ui/DayPicker';
import { Input } from '@/components/ui/Input';

type CardFormProps = {
  card?: CreditCard;
  onSave: (input: CardInput) => void;
  onCancel: () => void;
};

export function CardForm({ card, onSave, onCancel }: CardFormProps) {
  const [formError, setFormError] = useState('');
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CardInput>({
    resolver: zodResolver(CardInputSchema),
    defaultValues: card
      ? {
          name: card.name,
          color: card.color,
          closingDay: card.closingDay,
          dueDay: card.dueDay,
          limitCents: card.limitCents,
          usedCents: card.usedCents,
        }
      : {
          name: '',
          color: CARD_COLOR_PALETTE[5].value,
          closingDay: 5,
          dueDay: 15,
          limitCents: 0,
          usedCents: 0,
        },
  });

  const name = useWatch({ control, name: 'name' });
  const color = useWatch({ control, name: 'color' }) ?? CARD_COLOR_PALETTE[5].value;
  const closingDay = useWatch({ control, name: 'closingDay' });
  const dueDay = useWatch({ control, name: 'dueDay' });
  const limitCents = useWatch({ control, name: 'limitCents' });
  const usedCents = useWatch({ control, name: 'usedCents' });
  const cardColors = getCardPalette(color);
  const availableCents = (limitCents ?? 0) - (usedCents ?? 0);

  const submit = handleSubmit((input) => {
    setFormError('');
    try {
      onSave(input);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar o cartão. Tente novamente.',
      );
    }
  });

  return (
    <form className="card-form" onSubmit={submit} noValidate>
      <div
        className="card-preview"
        style={{
          background: `linear-gradient(135deg, ${cardColors.value}, ${cardColors.deep})`,
        }}
      >
        <div className="card-preview__top">
          <strong>{name?.trim() || 'Seu cartão'}</strong>
          <span aria-hidden="true">••••</span>
        </div>
        <div className="card-preview__bottom">
          <span>
            Fecha dia {closingDay} · Vence dia {dueDay}
          </span>
          <span>Disp. {formatBRL(availableCents)}</span>
        </div>
      </div>

      <Input
        label="Nome do cartão"
        autoComplete="off"
        maxLength={30}
        placeholder="Ex.: Nubank, Itaú Black"
        error={errors.name?.message}
        {...register('name')}
      />

      <div className="form-grid">
        <Controller
          control={control}
          name="closingDay"
          render={({ field }) => (
            <DayPicker
              label="Dia de fechamento"
              value={field.value}
              onValueChange={field.onChange}
              error={errors.closingDay?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="dueDay"
          render={({ field }) => (
            <DayPicker
              label="Dia de vencimento"
              value={field.value}
              onValueChange={field.onChange}
              error={errors.dueDay?.message}
            />
          )}
        />
      </div>

      <div className="form-grid">
        <Controller
          control={control}
          name="limitCents"
          render={({ field }) => (
            <CurrencyInput
              label="Limite"
              value={field.value}
              onValueChange={(value) => field.onChange(value ?? 0)}
              error={errors.limitCents?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="usedCents"
          render={({ field }) => (
            <CurrencyInput
              label="Total utilizado"
              value={field.value}
              onValueChange={(value) => field.onChange(value ?? 0)}
              error={errors.usedCents?.message}
            />
          )}
        />
      </div>

      <fieldset className="color-picker">
        <legend>Cor do cartão</legend>
        <div className="color-picker__options">
          {CARD_COLOR_PALETTE.map((option) => (
            <label
              className="color-picker__option"
              key={option.value}
              title={option.label}
              style={{ '--swatch-color': option.value } as React.CSSProperties}
            >
              <input
                type="radio"
                value={option.value}
                aria-label={option.label}
                {...register('color')}
              />
              <span aria-hidden="true" />
            </label>
          ))}
        </div>
      </fieldset>

      {formError ? (
        <p className="field__error" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          Salvar cartão
        </Button>
      </div>
    </form>
  );
}
