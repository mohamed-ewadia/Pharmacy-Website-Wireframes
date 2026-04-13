import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'primary';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'info', children, className = '' }: BadgeProps) {
  const variants = {
    success: 'bg-[#D1FAE5] text-[#065F46] border-[#6EE7B7]',
    warning: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
    error: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
    info: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
    primary: 'bg-[#D1FAE5] text-[var(--primary)] border-[var(--primary)]'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
