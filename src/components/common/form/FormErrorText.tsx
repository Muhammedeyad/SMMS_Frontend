import React from 'react';

interface FormErrorTextProps {
  message?: string | null;
  className?: string;
}

const FormErrorText: React.FC<FormErrorTextProps> = ({
  message,
  className,
}) => {
  if (!message) return null;
  return (
    <p role="alert" className={`text-red-500 text-xs mt-1 ${className ?? ''}`}>
      {message}
    </p>
  );
};

export default FormErrorText;
