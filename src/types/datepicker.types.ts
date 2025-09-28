import { Dayjs } from 'dayjs';

export interface DatePickerProps {
  id?: string;
  name?: string;
  label: string;
  value: Dayjs | null;
  onChange?: (date: Dayjs | null) => void;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  format?: string;
  className?: string;
  placeholder?: string;
  error?: string | null;
}
