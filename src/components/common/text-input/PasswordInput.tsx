import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5';
import type { PasswordInputProps } from '../../../types/text-input.types';
import FormErrorText from '../form/FormErrorText';
import { useState } from 'react';

const PasswordInput: React.FC<PasswordInputProps> = ({
  id = `password-input ${Date.now()}`,
  name,
  value,
  onChange,
  label,
  placeholder,
  error,
  required = false,
  disabled = false,
  onBlur,
  onFocus,
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`w-full ${className}`}>
      <label htmlFor={id} className="block text-stone-950 mb-1 text-sm">
        {label}
        {required && <span className="text-orange-600 ml-1">*</span>}
      </label>
      <div
        className={`flex items-center rounded-lg bg-white border min-h-[43px] px-3 ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${disabled ? 'bg-gray-50' : ''}`}
      >
        <input
          id={id}
          name={name}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e)}
          className="text-sm text-stone-950 outline-none flex-1 placeholder:text-stone-400 py-1"
          disabled={disabled}
          onBlur={onBlur}
          onFocus={onFocus}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="p-1 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
          tabIndex={-1}
          disabled={disabled}
        >
          {showPassword ? (
            <IoEyeOffOutline className="w-5 h-5" />
          ) : (
            <IoEyeOutline className="w-5 h-5" />
          )}
        </button>
      </div>
      <FormErrorText message={error} />
    </div>
  );
};

export default PasswordInput;
