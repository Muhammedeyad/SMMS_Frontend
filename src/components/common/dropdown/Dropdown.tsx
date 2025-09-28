import { useEffect, useState } from 'react';
import Select, {
  type SingleValue,
  type MultiValue,
  type InputActionMeta,
} from 'react-select';
import { RiArrowDropDownLine } from 'react-icons/ri';
import { customStyles } from './dropdown.styles';
import type { OptionBase } from '../../../types/common.types';
import type { DropdownProps } from '../../../types/dropdown.types';
import FormErrorText from '../form/FormErrorText';

const DropdownField = <TMulti extends boolean = false>({
  id = `select-dropdown ${Date.now()}`,
  name,
  label,
  placeholder = 'Search',
  className,
  options,
  value,
  onChange,
  onInputChange,
  onFocus = () => {},
  onBlur = () => {},
  onMenuOpen = () => {},
  onMenuClose = () => {},
  isMulti,
  isDisabled,
  isSearchable,
  isClearable = false,
  showDropdownIndicator = true,
  error,
  required,
}: DropdownProps<TMulti>) => {

  
  const [selectedValue, setSelectedValue] = useState<
    MultiValue<OptionBase> | SingleValue<OptionBase> | null
  >(null);
  const [internalInputValue, setInternalInputValue] = useState<string>('');

  const handleChange = (
    newValue: MultiValue<OptionBase> | SingleValue<OptionBase>
  ) => {
    if (isDisabled) return;
    setSelectedValue(newValue);
    onChange(newValue as TMulti extends true ? OptionBase[] : OptionBase);
  };

  useEffect(() => {
    setSelectedValue(
      (Array.isArray(value)
        ? (value as OptionBase[])
        : (value as OptionBase | null)) as
        | MultiValue<OptionBase>
        | SingleValue<OptionBase>
        | null
    );
  }, [value]);

  const handleInputChange = (val: string, meta: InputActionMeta) => {
    if (meta.action === 'menu-close' || meta.action === 'input-blur') {
      return val;
    }
    setInternalInputValue(val);
    onInputChange?.(val, meta);
    return val;
  };

  return (
    <div className={`flex flex-col gap-1 w-full ${className ?? ''}`}>
      {label && (
        <label htmlFor={name} className="text-black text-left">
          {label}
          {required && <span className="text-orange-550">*</span>}
        </label>
      )}
      <Select<OptionBase, TMulti>
        id={id}
        name={name}
        options={options}
        value={selectedValue}
        onChange={handleChange}
        inputValue={internalInputValue}
        onInputChange={handleInputChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onMenuOpen={onMenuOpen}
        onMenuClose={onMenuClose}
        isMulti={Boolean(isMulti) as TMulti}
        isDisabled={isDisabled}
        placeholder={placeholder}
        components={{
          DropdownIndicator: () =>
            showDropdownIndicator ? <RiArrowDropDownLine size={20} /> : null,
          IndicatorSeparator: null,
        }}
        styles={customStyles}
        isClearable={isClearable}
        isSearchable={isSearchable}
        backspaceRemovesValue={false}
        hideSelectedOptions={Boolean(isMulti)}
        controlShouldRenderValue={true}
        menuPlacement="auto"
        minMenuHeight={200}
        maxMenuHeight={300}
        required={required}
        closeMenuOnSelect={!isMulti}
        closeMenuOnScroll={true}
        menuShouldBlockScroll={false}
        menuPortalTarget={document.body}
        menuPosition="fixed"
      />
      <FormErrorText message={error ?? undefined} />
    </div>
  );
};

export default DropdownField;
