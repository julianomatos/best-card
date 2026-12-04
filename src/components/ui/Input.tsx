import { useId, type InputHTMLAttributes } from 'react';

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id?: string;
  label: string;
  error?: string;
  hint?: string;
};

export function Input({ id, label, error, hint, className = '', ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const description = error ?? hint;

  return (
    <label className="field" htmlFor={inputId}>
      <span className="field__label">{label}</span>
      <input
        id={inputId}
        className={`field__control ${error ? 'field__control--error' : ''} ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={description ? descriptionId : undefined}
        {...props}
      />
      {description ? (
        <span
          id={descriptionId}
          className={error ? 'field__error' : 'field__hint'}
          role={error ? 'alert' : undefined}
        >
          {description}
        </span>
      ) : null}
    </label>
  );
}
