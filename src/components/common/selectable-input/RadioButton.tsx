import type { RadioButtonProps } from '../../../types/selectable-input.types';
import FormErrorText from '../../common/form/FormErrorText';

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  value,
  options,
  onChange,
  disabled,
  name,
  id,
  className,
  error,
}) => {
  
  return (
    <div className={`flex flex-col gap-2 w-full ${className ?? ''}`}>
      {label && <label className="text-black text-left mb-2.5">{label}</label>}
      <div className="flex flex-wrap gap-5 items-center me-4">
        {options?.map((option) => (
          <div key={option.value} className="flex flex-wrap items-center me-4">
            <input
              id={`${id ?? name}-${option.value}`}
              type="radio"
              value={option.value}
              name={name}
              onChange={(e) => onChange(e, option)}
              checked={value?.value === option.value}
              disabled= {options?.disabled || disabled || false}
              className="relative cursor-pointer w-4 h-4 rounded-full peer appearance-none bg-white border-2 border-gray-500 checked:border-orange-500 after:content-[''] after:absolute after:inset-0 after:m-auto after:w-2 after:h-2 after:rounded-full after:bg-transparent checked:after:bg-orange-500"
            />
            <label
              htmlFor={`${id ?? name}-${option.value}`}
              className="ms-2 text-gray-900"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
      <FormErrorText message={error ?? undefined} />
    </div>
  );
};

export default RadioButton;
