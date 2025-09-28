'use client';
import React, { useEffect, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { RiEqualizerLine } from 'react-icons/ri';

type FilterOption = { value: string; label: string };

interface FilterDropdownProps {
  label?: string;
  selectedValue: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  label = 'Filtered by:',
  selectedValue,
  options,
  onChange,
  placeholder = 'Status',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === selectedValue);
  const displayText = selected ? selected.label : placeholder;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        className="flex items-center justify-between gap-4 w-[342px] max-w-full p-2 bg-white border border-gray-200 rounded-lg"
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <RiEqualizerLine className="text-slate-600" size={18} />
          <div className="flex items-center gap-2">
            <span className="text-slate-500">{label}</span>
            <span className="text-stone-900 font-medium">{displayText}</span>
          </div>
        </div>
        <FiChevronDown
          className={`text-slate-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          size={20}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-md">
          <ul role="listbox" className="py-1">
            {options.map((opt) => (
              <li key={opt.value}>
                <button
                  type="button"
                  className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-100 focus:bg-gray-100 focus:outline-none ${
                    opt.value === selectedValue
                      ? 'bg-orange-50 text-orange-700 font-medium'
                      : 'text-gray-700'
                  }`}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  role="option"
                  aria-selected={opt.value === selectedValue}
                >
                  {opt.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
