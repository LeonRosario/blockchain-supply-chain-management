import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from 'lucide-react';
import AnimatedCard from '@/components/motion/AnimatedCard';
import CountUp from '@/components/motion/CountUp';
import { cn } from '@/utils/cn';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  bgColor?: string;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
  onClick?: () => void;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  iconColor = 'text-accent-foreground',
  bgColor = 'bg-brand-soft',
  trend,
  onClick,
}: StatsCardProps) {
  const raw = String(value).replace(/,/g, '');
  const numeric = Number(raw);
  const isNumeric = raw.trim() !== '' && Number.isFinite(numeric);
  const decimals = raw.includes('.') ? Math.min(raw.split('.')[1]?.length ?? 0, 2) : 0;

  return (
    <AnimatedCard
      glow
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={cn(
        'group relative overflow-hidden p-5 sm:p-6',
        onClick &&
          'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100',
          bgColor
        )}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {title}
          </p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">
            {isNumeric ? (
              <CountUp value={numeric} decimals={decimals} />
            ) : (
              value
            )}
          </p>
          {trend && (
            <div
              className={cn(
                'mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                trend.isPositive
                  ? 'bg-mint-soft text-success'
                  : 'bg-danger/10 text-danger'
              )}
            >
              {trend.value > 0 ? (
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : trend.value < 0 ? (
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {trend.value >= 0 ? '+' : ''}
                {trend.value}%
              </span>
              <span className="font-normal opacity-75">{trend.label}</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset ring-ink/5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3',
            bgColor
          )}
        >
          <Icon className={cn('h-5 w-5', iconColor)} aria-hidden="true" />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </AnimatedCard>
  );
}
