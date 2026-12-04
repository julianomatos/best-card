import type { ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
  variant?: 'good' | 'warning' | 'danger' | 'neutral';
};

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
