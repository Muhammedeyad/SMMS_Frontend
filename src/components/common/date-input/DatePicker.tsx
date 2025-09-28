import React from 'react';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import type { DatePickerProps } from '../../../types/datepicker.types';
import { datePickerStyles } from './date-picker.styles';
import FormErrorText from '../form/FormErrorText';

const DatePicker: React.FC<DatePickerProps> = ({
  id = `date-picker ${Date.now()}`,
  name,
  label,
  value,
  onChange,
  required,
  format = 'DD/MM/YYYY',
  placeholder = 'Select date',
  className = '',
  error,
  disabled,
  readOnly,
}) => {
  return (
    <div className={`w-full ${className}`}>
      <label htmlFor={id} className="block text-stone-950 mb-1">
        {label}
        {required && <span className="text-orange-550">*</span>}
      </label>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MuiDatePicker
          value={value}
          onChange={onChange}
          format={format}
          disabled={disabled}
          readOnly={readOnly}
          slotProps={{
            textField: {
              id: id,
              name: name,
              required: required,
              fullWidth: true,
              variant: 'outlined',
              placeholder: placeholder,
              sx: datePickerStyles,
            },
            // Ensure popup renders in a portal to avoid aria-hidden focus conflicts
            popper: {
              disablePortal: false,
            },
            // Prevent the calendar open button from retaining focus when the
            // background may be aria-hidden by MUI modal manager
            openPickerButton: {
              tabIndex: -1,
              'aria-hidden': true as unknown as undefined,
            },
          }}
        />
      </LocalizationProvider>
      <FormErrorText message={error ?? undefined} />
    </div>
  );
};

export default DatePicker;
