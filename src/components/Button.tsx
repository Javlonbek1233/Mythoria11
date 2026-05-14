import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  glow?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  glow = true,
  className, 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-fantasy-gold/10 border-fantasy-gold/50 text-fantasy-gold hover:bg-fantasy-gold/20',
    secondary: 'bg-fantasy-blood/10 border-fantasy-blood/50 text-fantasy-blood hover:bg-fantasy-blood/20',
    ghost: 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative px-6 py-2 border font-serif text-[10px] tracking-[0.2em] uppercase transition-all rounded-lg overflow-hidden',
        glow && 'glow-gold',
        variants[variant],
        className
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
    </motion.button>
  );
}
