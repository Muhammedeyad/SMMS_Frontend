import type { OptionBase } from './common.types';

export type RadioButtonProps<TOption extends OptionBase = OptionBase> = {
  /**
   * The label for the radio button group. Default is undefined.
   */
  label?: string;
  /**
   *  The value of the radio button. Default is null.
   */
  value: TOption | null;
  /**
   *  Radio button group options.
   */
  options: TOption[];
  /**
   *  The callback function when the value changes.
   * Will pass back the change event and the selected option optionally.
   */
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    value?: TOption
  ) => void;
  /**
   *  Whether the radio button is disabled. Default is false.
   */
  disabled: boolean;
  /**
   *  The name of the radio button group.
   */
  name: string;
  /**
   *  The id of the radio button group. Default is undefined.
   */
  id?: string;
  /**
   *  Pass the className to customise the styles of the radio button group.
    Default is undefined.
  */
  className?: string;
  /**
   *  The error message to be displayed below the radio button group.
   *  Default is undefined.
   */
  error?: string | null;
};
