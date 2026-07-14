import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("card-base", className)} {...props}>
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export const GlassCard = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("glass rounded-card p-[32px]", className)} {...props}>
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
