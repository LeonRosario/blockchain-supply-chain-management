import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold tracking-[-0.01em] transition-[color,background-color,border-color,box-shadow,transform,filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:translate-y-0 active:scale-[0.985]',
  {
    variants: {
      variant: {
        default:
          'border border-ink/5 bg-sun text-ink-solid shadow-[0_1px_0_rgb(18_10_11_/_0.04)] hover:-translate-y-0.5 hover:bg-sun/90 hover:shadow-sun',
        ink: 'bg-ink text-cream shadow-soft hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-card',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm hover:-translate-y-0.5 hover:bg-destructive/90',
        outline:
          'border border-border bg-card text-foreground shadow-soft hover:-translate-y-0.5 hover:border-primary/40 hover:bg-brand-soft/60',
        secondary:
          'border border-transparent bg-brand-soft text-accent-foreground hover:-translate-y-0.5 hover:bg-brand-soft/70',
        ghost:
          'text-foreground hover:bg-secondary hover:text-foreground',
        glass:
          'glass text-foreground shadow-soft hover:border-primary/30 hover:shadow-glow',
        link: 'text-accent-foreground underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-xl px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
