import type {
  StepClasses,
  StepLabelClasses,
  StepperClasses,
} from '@mui/material';

export const StepperStyles: Partial<StepperClasses> = {
  root: 'w-full flex justify-around',
};

export const StepStyles: Partial<StepClasses> = {
  root: '!p-0 flex-1 min-w-0',
};

export const StepLabelStyles: Partial<StepLabelClasses> = {
  active: 'border-b-3 border-orange-550',
  label: 'pb-[2.5px] !font-[Poppins] whitespace-nowrap',
  iconContainer: 'pb-[1px]',
  root: 'pr-3',
};
