import React from 'react';
import type { ButtonProps, ButtonVariant } from '../../../types/button.types';

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) => {
  const baseClasses =
    'px-4 py-2 rounded-lg font-medium transition-colors duration-200 w-44';

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-orange-550 text-orange-50 focus:ring-orange-500 disabled:bg-orange-300',
    secondary:
      'bg-orange-50 text-orange-550 focus:ring-orange-500 disabled:bg-orange-25 disabled:text-orange-300',
    'outline-primary':
      'bg-transparent text-orange-550 border border-orange-550 focus:ring-orange-500 disabled:text-orange-300',
  };

  const disabledClasses = disabled
    ? 'cursor-not-allowed opacity-60'
    : 'cursor-pointer';

  const combinedClasses =
    `${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`.trim();

  return (
    <button
      type={type}
      className={combinedClasses}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
