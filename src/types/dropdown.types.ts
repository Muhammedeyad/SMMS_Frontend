import type { MultiValue, SingleValue } from 'react-select';
import type { OptionBase } from './common.types';

export interface DropdownProps<TMulti extends boolean = false> {
  /**
   *  Indicates the id of the html dropdown container. Default is undefined.
   */
  id?: string;
  /**
   *  Indicates the name of the html dropdown container. Default is undefined.
   */
  name?: string;
  /**
   *  The label to display for the dropdown. Default is undefined.
   */
  label?: string;
  /**
   *  The placeholder to display for the dropdown.
   *  Accepts a string or a React node/component. Default is undefined.
   */
  placeholder?: string | React.ReactNode;
  /**
   *  The class name to apply to the dropdown. Default is undefined.
   */
  className?: string;
  /**
   *  The options to display in the dropdown.
   */
  options: OptionBase[];
  /** Selected value. Conditional on isMulti. */
  value: TMulti extends true
    ? MultiValue<OptionBase>
    : SingleValue<OptionBase> | null;
  /**
   *  The callback function when the value changes.
   *  Will pass back the change event and the selected option optionally.
   */
  onChange: (value: TMulti extends true ? OptionBase[] : OptionBase) => void;
  /**
   *  The callback function when the search input value changes.
   *  Will pass back the input value and the meta object.
   */
  onInputChange?: (
    inputValue: string,
    meta: { action: string }
  ) => void | Promise<void>;
  /**
   *  The callback function when the focus event is triggered.
   *  Will pass back the focus event.
   */
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  /**
   *  The callback function when the blur event is triggered.
   *  Will pass back the blur event.
   */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /**
   *  Whether the dropdown should allow multiple selections. Default is false.
   */
  isMulti?: TMulti;
  /**
   *  Whether the dropdown is disabled. Default is false.
   */
  isDisabled?: boolean;
  /**
   *  Whether search can be performed on the dropdown options. Default is true.
   */
  isSearchable?: boolean;
  /**
   *  Whether the dropdown value can be cleared. Default is false.
   */
  isClearable?: boolean;
  /**
   *  The error to display for the dropdown. Error message will be displayed below the dropdown.
    Default is undefined.
   */
  error?: string | null;
  /**
   *  Whether the dropdown is required. Default is false.
   */
  required?: boolean;
  /**
   *  Whether the dropdown should show the dropdown indicator. Default is true.
   */
  showDropdownIndicator?: boolean;
  /**
   *  The callback function when the menu opens.
   */
  onMenuOpen?: () => void;
  /**
   *  The callback function when the menu closes.
   */
  onMenuClose?: () => void;
}
