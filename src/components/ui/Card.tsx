import { HTMLAttributes, forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const cardVariants = cva(
  'bg-[var(--card)] border border-[var(--border)] transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'rounded-xl shadow-md hover:shadow-xl',
        elevated: 'rounded-xl shadow-lg hover:shadow-xl',
        featured: 'rounded-xl shadow-lg hover:shadow-xl',
      },
      padding: {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
        xl: 'p-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
    },
  }
);

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  hoverable?: boolean;
  featured?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, hoverable = false, featured = false, children, ...props }, ref) => {
    const cardContent = (
      <div
        className={cn(
          cardVariants({ variant, padding }),
          hoverable && 'hover:bg-gradient-to-br hover:from-[var(--accent)]/[0.03] hover:to-transparent cursor-pointer',
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );

    if (featured) {
      return (
        <div className="rounded-xl bg-gradient-to-br from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent)] p-[2px]">
          <div className={cn(cardVariants({ variant, padding }), 'h-full w-full rounded-[calc(0.75rem-2px)]', className)}>
            {children}
          </div>
        </div>
      );
    }

    return cardContent;
  }
);

Card.displayName = 'Card';
