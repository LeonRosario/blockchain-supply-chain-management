import { cn } from '@/utils';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('skeleton-shimmer rounded-xl bg-muted', className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export { Skeleton };
