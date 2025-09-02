import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  variant?: 'default' | 'elevated';
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ 
  variant = 'default', 
  className, 
  children 
}) => {
  const baseClasses = 'bg-surface rounded-lg border';
  
  const variants = {
    default: 'border-gray-200',
    elevated: 'border-gray-200 shadow-card'
  };

  return (
    <div className={cn(baseClasses, variants[variant], className)}>
      {children}
    </div>
  );
};