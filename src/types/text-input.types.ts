export type MobileNumberInputProps = {
  /**
   * Assigns the id to the mobile number input. Default is undefined.
   */
  id?: string;
  /**
   * Assigns the name to the mobile number input. Default is undefined.
   */
  name?: string;
  /**
   * The label for the mobile number input. Default is undefined.
   */
  label?: string;
  /**
   * The value of the mobile number input.
   */
  value: string;
  /**
   * The callback function when the value changes.
   * Will pass back the change event and the selected option optionally.
   */
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value?: string
  ) => void;
  /**
   * The callback function when the blur event is triggered.
   * Will pass back the blur event.
   */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * Whether the mobile number input is read only. Default is false.
   */
  readOnly?: boolean;
  /**
   * The placeholder for the mobile number input.
   * Default is undefined.
   */
  placeholder?: string;
  /**
   * Whether the mobile number input is disabled. Default is false.
   */
  disabled?: boolean;
  /**
   * The error message to display for the mobile number input.
   */
  error?: string | null;
  /**
   * Whether the mobile number input is required. Default is false.
   */
  required?: boolean;
  /**
   * The class name to apply to the mobile number input.
   */
  className?: string;
};

export interface PasswordInputProps {
  /**
   * Assigns the id to the password input. Default is auto generated.
   */
  id?: string;
  /**
   * Assigns the name to the password input. Default is auto generated.
   */
  name?: string;
  /**
   * The value of the password input.
   */
  value: string;
  /**
   * The callback function when the value changes.
   * Will pass back the change event.
   */
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /**
   * The label for the password input.
   */
  label: string;
  /**
   * The placeholder for the password input.
   */
  placeholder?: string;
  /**
   * The error message to display for the password input.
   */
  error?: string | null;
  /**
   * Whether the password input is required. Default is false.
   */
  required?: boolean;
  /**
   * The class name to apply to the password input.
   */
  className?: string;
  /**
   * The callback function when the blur event is triggered.
   * Will pass back the blur event.
   */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * The callback function when the focus event is triggered.
   * Will pass back the focus event.
   */
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * Whether the password input is read only. Default is false.
   */
  readOnly?: boolean;
  /**
   * Whether the password input is disabled. Default is false.
   */
  disabled?: boolean;
}
