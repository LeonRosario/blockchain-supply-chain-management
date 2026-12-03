import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'relative flex animate-in flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-cream/60 px-6 py-14 text-center fade-in-0 slide-in-from-bottom-1 duration-300',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-brand-soft/70 to-transparent"
      />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/20 bg-brand-soft text-accent-foreground shadow-soft">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight">
        {title}
      </h3>
      {description && (
        <p className="relative mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="relative mt-6">{action}</div>}
    </div>
  );
}
