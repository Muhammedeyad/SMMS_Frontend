import { type StylesConfig } from 'react-select';
import type { OptionBase } from '../../../types/common.types';

export const customStyles: StylesConfig<OptionBase, boolean> = {
  container: (base) => ({
    ...base,
  }),
  control: (base) => ({
    ...base,
    borderWidth: '1px',
    borderRadius: '8px',
    minHeight: '43px',
    borderColor: 'var(--border-gray)',
    boxShadow: 'var(--box-shadow-gray)',
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 8,
    margin: 0,
    overflowY: 'auto',
    backgroundColor: 'var(--shade-gray)',
  }),
  menuList: (base) => ({
    ...base,
    maxHeight: 300,
    /* Scrollbar styles */
    '::-webkit-scrollbar': {
      width: '6px',
    },
    '::-webkit-scrollbar-thumb': {
      backgroundColor: 'var(--primary-color)',
      borderRadius: '10px',
    },
    '::-webkit-scrollbar-track': {
      backgroundColor: 'transparent',
    },

    /* Firefox scrollbar styling */
    scrollbarWidth: 'thin',
    scrollbarColor: 'var(--primary-color) transparent',
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 9999, // Higher than modal's z-50 (which is 50)
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused
      ? 'var(--hover-primary-color)'
      : 'transparent',
    color: !state.isFocused ? 'var(--text-primary)' : 'var(--primary-color)',
    padding: '8px 12px',
    margin: '0',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '15px',
    alignItems: 'center',
    ':hover': {
      color: 'var(--primary-color)',
    },
    ':focus': {
      color: 'var(--primary-color)',
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: 'var(--text-primary)',
  }),
  multiValue: (base) => ({
    ...base,
    borderRadius: 4,
    padding: '2px 6px',
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: 'var(--accent-primary)',
  }),
  multiValueRemove: (base) => ({
    ...base,
    cursor: 'pointer',
  }),
  placeholder: (base) => ({
    ...base,
    textAlign: 'left',
    fontSize: '14px',
  }),
  input: (base) => ({
    ...base,
    color: 'var(--text-primary)',
  }),
};
