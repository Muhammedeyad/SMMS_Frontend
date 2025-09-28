import React from 'react';
import FormErrorText from '../form/FormErrorText';
import type { TextInputProps } from '../../../types/form-input.types';

const TextInput: React.FC<TextInputProps> = ({
  id = `text-input ${Date.now()}`,
  name,
  label,
  placeholder = 'Enter text',
  value,
  onChange,
  onBlur,
  readOnly = false,
  required = false,
  disabled = false,
  type = 'text',
  error,
}) => {
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-stone-950 mb-1 text-sm">
        {label}
        {required && <span className="text-orange-550">*</span>}
      </label>
      <div
        className={`flex items-center rounded-lg bg-white border min-h-[43px] px-3 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value ?? ''}
          onChange={(e) => {
            if (!disabled && !readOnly) {
              onChange?.(e);
            }
          }}
          onBlur={onBlur}
          readOnly={readOnly}
          className="text-sm text-stone-950 outline-none flex-1 placeholder:text-sm py-1"
          disabled={disabled}
        />
      </div>
      <FormErrorText message={error ?? undefined} />
    </div>
  );
};

export default TextInput;
