import React, { ReactNode } from 'react';
import { X } from 'lucide-react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  onClose?: () => void;
  variant?: 'default' | 'elevated' | 'bordered';
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  title,
  subtitle,
  onClose,
  variant = 'default'
}) => {
  const variantStyles = {
    default: 'bg-surface border border-line',
    elevated: 'bg-surface border border-line shadow-soft',
    bordered: 'bg-surface border border-ink/15',
  };

  return (
    <div className={`rounded-lg overflow-hidden ${variantStyles[variant]} ${className}`}>
      {(title || onClose) && (
        <div className="px-6 py-4 border-b border-line flex justify-between items-start">
          <div>
            {title && <h3 className="text-base font-semibold text-ink tracking-tight">{title}</h3>}
            {subtitle && <p className="text-sm text-muted mt-0.5">{subtitle}</p>}
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-muted hover:text-ink hover:bg-ink/[0.05] rounded-md transition-colors duration-150"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};

export default Card;
