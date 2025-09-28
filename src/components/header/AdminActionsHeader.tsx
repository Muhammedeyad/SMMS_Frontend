import React from 'react';
import FilterDropdown from '../common/dropdown/FilterDropdown';
import type {
  FilterDropdownProps,
  AdminActionsHeaderProps,
} from '../../types/common.types';
import Button from '../common/button/Button';
import { GoPlus } from 'react-icons/go';

// Adapter to use shared FilterDropdown in header
const HeaderFilterDropdown: React.FC<FilterDropdownProps> = ({
  labelText = 'Filtered by:',
  options,
  value,
  onChange,
  className,
}) => (
  <FilterDropdown
    label={labelText + ':'}
    options={options.map((o) => ({ value: o.value, label: o.label }))}
    selectedValue={value ?? ''}
    onChange={(val) => onChange?.(val)}
    className={className}
  />
);

const AdminActionsHeader: React.FC<AdminActionsHeaderProps> = ({
  className,
  filter = { options: [] },
  action = {},
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 w-full ${className ?? ''}`}
    >
      {filter !== false && (
        <div className="w-full sm:w-auto sm:flex-shrink-0">
          <HeaderFilterDropdown
            labelText={filter.labelText}
            options={filter.options}
            value={filter.value}
            onChange={filter.onChange}
            className={filter.className}
          />
        </div>
      )}
      {action !== false && (
        <div className="w-full sm:w-auto sm:flex-shrink-0">
          <Button
            variant="primary"
            className="flex items-center gap-2"
            onClick={action.onClick}
          >
            <GoPlus className="w-4 h-4 text-white flex-shrink-0" />
            <span>{action.label}</span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default AdminActionsHeader;
