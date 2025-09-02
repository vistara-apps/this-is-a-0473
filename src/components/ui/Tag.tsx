import React from 'react';
import { cn } from '../../utils/cn';

interface TagProps {
  variant?: 'skill' | 'location';
  className?: string;
  children: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({ 
  variant = 'skill', 
  className, 
  children 
}) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  const variants = {
    skill: 'bg-blue-100 text-blue-800',
    location: 'bg-green-100 text-green-800'
  };

  return (
    <span className={cn(baseClasses, variants[variant], className)}>
      {children}
    </span>
  );
};