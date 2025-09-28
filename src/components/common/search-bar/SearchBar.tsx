import { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { useDebouncedCallback } from '../../../hooks/useDebouncedCallback';
import { DEBOUNCE_MS } from '../../../constants/common-constants';

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string, signal?: AbortSignal) => void;
  onSearch?: (value: string) => void;
  debounceMs?: number;
  className?: string;
  inputClassName?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search…',
  value,
  onChange,
  onSearch,
  debounceMs = DEBOUNCE_MS.SEARCH,
  className,
  inputClassName,
}) => {
  const [internal, setInternal] = useState<string>(value ?? '');

  useEffect(() => {
    if (value && value !== internal) {
      setInternal(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const debouncedChange = useDebouncedCallback(
    (next: string, signal?: AbortSignal) => {
      onChange?.(next, signal);
    },
    debounceMs
  );

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setInternal(next);
    debouncedChange(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(internal.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-center gap-2 w-full ${className ?? ''}`}
      role="search"
    >
      <div className="relative flex-1">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-orange-500">
          <IoSearchOutline />
        </span>
        <input
          type="search"
          value={internal}
          onChange={handleInput}
          placeholder={placeholder}
          className={`w-full rounded-lg border bg-orange-50 py-2 pl-10 pr-3 text-sm text-gray-900 placeholder-orange-500 border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100 ${inputClassName ?? ''}`}
        />
      </div>
    </form>
  );
};

export default SearchBar;
