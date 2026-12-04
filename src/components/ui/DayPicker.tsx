import { useId } from 'react';

type DayPickerProps = {
  id?: string;
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  error?: string;
};

export function DayPicker({ id, label, value, onValueChange, error }: DayPickerProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <label className="field" htmlFor={selectId}>
      <span className="field__label">{label}</span>
      <select
        id={selectId}
        className={`field__control day-picker ${error ? 'field__control--error' : ''}`}
        value={value}
        onChange={(event) => onValueChange(Number(event.target.value))}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        {Array.from({ length: 31 }, (_, index) => index + 1).map((day) => (
          <option value={day} key={day}>
            Dia {day}
          </option>
        ))}
      </select>
      {error ? (
        <span id={errorId} className="field__error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
