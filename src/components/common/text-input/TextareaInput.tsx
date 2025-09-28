import React from 'react';
import FormErrorText from '../form/FormErrorText';
import { type TextAreaProps } from '../../../types/form-input.types';

const TextAreaInput: React.FC<TextAreaProps> = ({
  id = `textarea-input ${Date.now()}`,
  name,
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  readOnly = false,
  required = false,
  disabled = false,
  rows = 6,
  className,
  error,
}) => {
  return (
    <div className={`w-full ${className ?? ''}`}>
      <label htmlFor={id} className="block text-stone-950 mb-2.5">
        {label}
        {required && <span className="text-orange-550">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={(e) => {
          if (!disabled && !readOnly) {
            onChange?.(e);
          }
        }}
        onBlur={onBlur}
        rows={rows}
        className={`w-full min-h-[100px] bg-transparent py-2 px-3 text-sm outline-none resize-y text-stone-950 flex-1 placeholder:text-sm border rounded-lg ${error ? 'border-red-500' : 'border-gray-300'}`}
        disabled={disabled}
      />
      <FormErrorText message={error ?? undefined} />
    </div>
  );
};

export default TextAreaInput;
