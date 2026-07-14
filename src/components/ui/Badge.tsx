import React from 'react';
import { cn } from '../../lib/utils';
import { LucideIcon } from 'lucide-react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: LucideIcon;
  children: React.ReactNode;
}

export function Badge({ icon: Icon, className, children, ...props }: BadgeProps) {
  return (
    <div 
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/20 text-primary shadow-level-1 hover:-translate-y-0.5 transition-transform cursor-default text-label",
        className
      )}
      {...props}
    >
      {Icon && <Icon size={14} className="text-primary" />}
      {children}
    </div>
  );
}
