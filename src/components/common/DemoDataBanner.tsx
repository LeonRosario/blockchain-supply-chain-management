import { AlertTriangle, Database } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface DemoDataBannerProps {
  message?: ReactNode;
  className?: string;
  title?: string;
  tone?: 'warning' | 'info';
}

/**
 * Visible disclosure for records that come from the local demo database.
 * Used anywhere sample data could otherwise be mistaken for live data.
 */
export default function DemoDataBanner({
  message,
  className,
  title = 'Demo data',
  tone = 'warning',
}: DemoDataBannerProps) {
  const Icon = tone === 'warning' ? AlertTriangle : Database;
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm',
        tone === 'warning'
          ? 'border-warning/15 bg-sun-soft text-warning'
          : 'border-brand/20 bg-brand-soft/70 text-accent-foreground',
        className
      )}
      role="note"
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
          tone === 'warning' ? 'bg-sun/50 text-warning' : 'bg-brand/15 text-accent-foreground'
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="font-display font-semibold">{title}</p>
        <div className="mt-1 leading-relaxed opacity-90">
          {message ??
            'The backend is unavailable. These records are local sample data and are not blockchain-verified.'}
        </div>
      </div>
    </div>
  );
}
