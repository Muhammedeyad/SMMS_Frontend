import { useEffect, useState } from 'react';
import type { MobileNumberInputProps } from '../../../types/text-input.types';
import FormErrorText from '../form/FormErrorText';

const MobileNumberInput: React.FC<MobileNumberInputProps> = ({
  name,
  id,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled,
  error,
  required = false,
  readOnly = false,
}) => {
  const [inputValue, setInputValue] = useState<string>(value);
  const formatPhoneNumber = (input: string) => {
    const digits = input.replace(/\D/g, '');

    const limitedDigits = digits.slice(0, 10);

    if (limitedDigits.length > 5) {
      return `${limitedDigits.slice(0, 5)} ${limitedDigits.slice(5)}`;
    }
    return limitedDigits;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatPhoneNumber(e.target.value);
    onChange?.(e, formattedValue);
  };

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <div className="flex flex-col gap-1 w-full text-sm">
      {label && (
        <label htmlFor={name} className="block text-stone-950 text-sm">
          {label}
          {required && <span className="text-orange-550">*</span>}
        </label>
      )}
      <div
        className={`flex gap-2 border bg-white rounded-lg items-center px-2 py-1.5 ${error ? 'border-red-500' : 'border-gray-300'}`}
      >
        <section className="flex gap-1 justify-center items-center border-r border-gray-300 h-5">
          <span className="text-xs text-center font-medium w-9">+91</span>
        </section>
        <input
          id={id}
          name={name}
          type="tel"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={onBlur}
          placeholder={placeholder}
          readOnly={readOnly}
          disabled={disabled}
          className="text-sm placeholder:text-sm w-full text-stone-950 outline-none flex-1 py-1"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={10}
        />
      </div>
      <FormErrorText message={error ?? undefined} className="!mt-0" />
    </div>
  );
};

export default MobileNumberInput;
