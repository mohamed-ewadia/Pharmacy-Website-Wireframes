import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white border border-[var(--border)] rounded-xl p-6 ${
        hover ? 'transition-all hover:shadow-lg hover:border-[var(--primary)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
