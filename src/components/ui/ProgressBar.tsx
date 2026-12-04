import { getUsagePercent } from '@/lib/card-usage';

type ProgressBarProps = {
  usedCents: number;
  limitCents: number;
  label: string;
};

export function ProgressBar({ usedCents, limitCents, label }: ProgressBarProps) {
  const usagePercent = getUsagePercent(usedCents, limitCents);
  const boundedPercent = Math.min(Math.max(usagePercent, 0), 100);
  const status = usagePercent > 90 ? 'danger' : usagePercent >= 70 ? 'warning' : 'good';

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(boundedPercent)}
    >
      <span
        className={`progress__fill progress__fill--${status}`}
        style={{ width: `${boundedPercent}%` }}
      />
    </div>
  );
}
