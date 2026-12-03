import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface AlertNotificationProps {
  variant?: 'default' | 'destructive' | 'success' | 'warning';
  className?: string;
  title?: string;
  description: React.ReactNode;
}

const variantStyles = {
  default: 'border-brand/25 bg-brand-soft/70 text-foreground',
  destructive: 'border-danger/20 bg-danger/10 text-danger',
  success: 'border-success/15 bg-mint-soft text-success',
  warning: 'border-warning/15 bg-sun-soft text-warning',
} as const;

const variantIcons = {
  default: Info,
  destructive: XCircle,
  success: CheckCircle2,
  warning: AlertTriangle,
} as const;

const AlertNotification = ({
  variant = 'default',
  className,
  title,
  description,
}: AlertNotificationProps) => {
  const Icon = variantIcons[variant];

  return (
    <div
      className={cn(
        'relative w-full rounded-2xl border p-4',
        variantStyles[variant],
        className
      )}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="flex-1">
          {title && <h4 className="mb-1 font-display font-semibold">{title}</h4>}
          <div className="text-sm leading-relaxed">{description}</div>
        </div>
      </div>
    </div>
  );
};

AlertNotification.displayName = 'AlertNotification';

export { AlertNotification };

// Also export simpler Alert types for compatibility
export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'destructive';
}

export const Alert = ({ variant = 'default', className, children }: AlertProps) => (
  <div
    className={cn(
      'relative w-full rounded-2xl border p-4',
      variant === 'default' && 'border-brand/25 bg-brand-soft/70 text-foreground',
      variant === 'destructive' && 'border-danger/20 bg-danger/10 text-danger',
      className
    )}
    role="alert"
  >
    {children}
  </div>
);

export const AlertTitle = ({ className, children }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h4 className={cn('font-display font-semibold', className)}>{children}</h4>
);

export const AlertDescription = ({ className, children }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm', className)}>{children}</p>
);
