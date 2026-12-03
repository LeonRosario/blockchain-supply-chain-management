import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface InfoFieldProps {
  label: string;
  value: ReactNode;
  icon?: React.ElementType;
  className?: string;
  valueClassName?: string;
}

export default function InfoField({
  label,
  value,
  icon: Icon,
  className,
  valueClassName,
}: InfoFieldProps) {
  return (
    <div className={cn('rounded-xl border border-border bg-cream/70 p-3.5', className)}>
      <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </div>
      <div className={cn('mt-1.5 break-words text-sm font-semibold', valueClassName)}>
        {value}
      </div>
    </div>
  );
}