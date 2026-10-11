import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'cyan' | 'emerald' | 'amber' | 'purple' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}: BadgeProps) {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs sm:text-sm';

  const variantClasses = {
    default: 'bg-zinc-800/80 text-zinc-300 border border-zinc-700/60',
    cyan: 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/60',
    emerald: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60',
    amber: 'bg-amber-950/60 text-amber-300 border border-amber-800/60',
    purple: 'bg-purple-950/60 text-purple-300 border border-purple-800/60',
    outline: 'bg-transparent text-zinc-400 border border-zinc-700/60 hover:text-zinc-200',
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded-md tracking-tight transition-colors ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
