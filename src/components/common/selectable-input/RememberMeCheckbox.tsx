import React from 'react';

interface CheckboxProps {
  id?: string;
  name?: string;
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  labelClassName?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  name,
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  className = '',
  labelClassName = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const checkboxId = id || name || `checkbox-${Date.now()}`;

  return (
    <div className={`flex items-center ${className}`}>
      <label
        htmlFor={checkboxId}
        className={`flex items-center gap-2.5 cursor-pointer ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${labelClassName}`}
      >
        <div className="relative">
          <input
            id={checkboxId}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            required={required}
            className="sr-only"
            aria-label={label || 'Checkbox'}
          />
          <div
            className={`${sizeClasses[size]} border-2 border-slate-300 rounded flex items-center justify-center bg-white transition-colors ${
              checked ? 'border-orange-500 bg-orange-50' : ''
            } ${disabled ? 'opacity-50' : ''}`}
          >
            {checked && (
              <svg
                className={`${sizeClasses[size]} text-orange-600`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        </div>
        {label && (
          <span
            className={`text-slate-600 ${textSizeClasses[size]} ${disabled ? 'opacity-50' : ''}`}
          >
            {label}
            {required && <span className="text-orange-550 ml-1">*</span>}
          </span>
        )}
      </label>
    </div>
  );
};

export default Checkbox;
