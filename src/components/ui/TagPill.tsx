import React from 'react';

interface TagPillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'subtle' | 'filter';
  size?: 'sm' | 'md';
}

export const TagPill: React.FC<TagPillProps> = ({
  label,
  active = false,
  onClick,
  variant = 'subtle',
  size = 'md'
}) => {
  const isClickable = Boolean(onClick);

  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';
  
  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-4 py-1.5 text-sm'
  };

  const getVariantStyles = () => {
    if (variant === 'filter') {
      if (active) {
        return 'bg-espresso text-cream font-semibold shadow-sm';
      }
      return 'bg-cream-card text-espresso border border-border-cream hover:border-espresso/40 hover:bg-sand/60';
    }

    if (variant === 'solid') {
      return 'bg-espresso text-cream';
    }

    if (variant === 'outline') {
      return 'bg-transparent text-espresso border border-espresso/20 hover:border-espresso';
    }

    // subtle default
    return 'bg-sand/80 text-espresso hover:bg-sand';
  };

  return (
    <button
      type={isClickable ? 'button' : undefined}
      onClick={onClick}
      disabled={!isClickable}
      className={`${baseStyles} ${sizeStyles[size]} ${getVariantStyles()} ${
        isClickable ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'
      }`}
    >
      {label}
    </button>
  );
};
