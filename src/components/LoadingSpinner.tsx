// src/components/LoadingSpinner.tsx

'use client';

import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      <Loader2 
        className={`${sizeClasses[size]} text-primary-600 animate-spin mb-4`} 
        strokeWidth={2}
      />
      {text && (
        <p className="text-warm-600 font-medium">{text}</p>
      )}
    </div>
  );
}
