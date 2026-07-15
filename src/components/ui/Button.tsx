import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  href?: string;
  external?: boolean;
  withArrow?: boolean;
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  href, 
  external, 
  withArrow,
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = "w-full sm:w-auto h-[60px] px-[28px] rounded-btn font-semibold flex items-center justify-center gap-2 transition-all duration-350 hover:-translate-y-1 group";
  
  const variants = {
    primary: "bg-surface-dark text-white hover:shadow-level-2",
    secondary: "bg-white text-text-primary border border-border-subtle hover:shadow-level-1 hover:bg-bg-secondary",
    glass: "bg-white/50 backdrop-blur-md border border-border-subtle text-text-primary hover:shadow-level-1 hover:bg-white/80"
  };

  const combinedClassName = cn(baseStyles, variants[variant], className);

  const content = (
    <>
      {children}
      {withArrow && <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-350" />}
    </>
  );

  if (href) {
    const isExternal = external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

    if (isExternal) {
      return (
        <a 
          href={href} 
          className={combinedClassName}
          target="_blank"
          rel="noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <Link 
        to={href} 
        className={combinedClassName}
      >
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {content}
    </button>
  );
}
