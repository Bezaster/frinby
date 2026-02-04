import React from 'react';
import { cn } from '../utils/cn';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition',
        variant === 'primary' &&
          'bg-gradient-to-r from-brand.purple via-brand.magenta to-brand.orange text-white shadow-glow hover:opacity-90',
        variant === 'secondary' &&
          'border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10',
        variant === 'ghost' && 'text-slate-200 hover:text-white',
        className
      )}
      {...props}
    />
  );
};

export default Button;
