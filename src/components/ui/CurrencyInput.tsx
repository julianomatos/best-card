import { useId, useState, type ChangeEvent } from 'react';
import { formatBRL } from '@/domain/money';

type CurrencyInputProps = {
  id?: string;
  label: string;
  value: number | null | undefined;
  onValueChange: (value: number | null) => void;
  error?: string;
  hint?: string;
};

function formatInputValue(value: number | null | undefined): string {
  return value === null || value === undefined || value === 0
    ? ''
    : formatBRL(value).replace(/^R\$\s*/u, '');
}

export function CurrencyInput({
  id,
  label,
  value,
  onValueChange,
  error,
  hint,
}: CurrencyInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const displayValue = formatInputValue(value);
  const [parseError, setParseError] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(/\D/g, '');
    if (digits === '') {
      setParseError('');
      onValueChange(null);
      return;
    }

    const cents = Number(digits);
    if (!Number.isSafeInteger(cents)) {
      setParseError('O valor informado é muito alto.');
      return;
    }

    setParseError('');
    onValueChange(cents);
  };

  const currentError = error ?? parseError;
  const description = currentError ?? hint;

  return (
    <label className="field" htmlFor={inputId}>
      <span className="field__label">{label}</span>
      <span className="currency-field">
        <span className="currency-field__prefix" aria-hidden="true">
          R$
        </span>
        <input
          id={inputId}
          className={`field__control currency-field__control ${
            currentError ? 'field__control--error' : ''
          }`}
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          aria-invalid={Boolean(currentError)}
          aria-describedby={description ? descriptionId : undefined}
        />
      </span>
      {description ? (
        <span
          id={descriptionId}
          className={currentError ? 'field__error' : 'field__hint'}
          role={currentError ? 'alert' : undefined}
        >
          {description}
        </span>
      ) : null}
    </label>
  );
}
