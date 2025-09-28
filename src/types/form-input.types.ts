export interface TextInputProps {
  id?: string;
  name?: string;
  label: string;
  placeholder?: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  type?: string;
  className?: string;
  error?: string | null;
}

export interface TextAreaProps {
  id?: string;
  name?: string;
  label: string;
  placeholder: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  rows?: number;
  className?: string;
  error?: string | null;
}
