import React from 'react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, className, centered = false }: SectionHeadingProps) {
  return (
    <div className={cn("mb-[40px] md:mb-[80px]", centered && "text-center", className)}>
      <h2 className="text-section-heading mb-[24px] text-text-primary">{title}</h2>
      {subtitle && (
        <p className={cn("text-subheading max-w-[620px] text-text-secondary", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
