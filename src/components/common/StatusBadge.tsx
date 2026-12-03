import { cn } from '@/utils';

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';

const toneClasses: Record<StatusTone, string> = {
  success: 'border-transparent bg-mint-soft text-success',
  warning: 'border-transparent bg-sun-soft text-warning',
  danger: 'border-transparent bg-danger/10 text-danger',
  info: 'border-transparent bg-sky-soft text-info',
  neutral: 'border-border bg-secondary text-muted-foreground',
  purple: 'border-transparent bg-brand-soft text-accent-foreground',
};

interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  className?: string;
  dot?: boolean;
  /** Soft pulse for pending / confirming states. */
  pulse?: boolean;
}

export default function StatusBadge({
  label,
  tone = 'neutral',
  className,
  dot = false,
  pulse = false,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-[0.01em]',
        toneClasses[tone],
        className
      )}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          {pulse && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {label}
    </span>
  );
}
