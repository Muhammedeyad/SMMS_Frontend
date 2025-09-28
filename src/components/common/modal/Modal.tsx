import React, { useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import type { ModalSize, ModalProps } from '../../../types/common.types';
import { IoIosCloseCircle } from 'react-icons/io';

const sizeToClasses: Record<ModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'w-[95%] h-[90%] max-w-none',
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  showCloseButton = true,
  closeOnBackdrop = true,
  closeOnEsc = true,
  size = 'lg',
  className,
  contentClassName,
}) => {
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, closeOnEsc, onClose]);

  const container = useMemo(
    () => (typeof window !== 'undefined' ? document.body : null),
    []
  );

  if (!isOpen || !container) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 text-sm flex items-center justify-center p-3 sm:p-4 no-scrollbar">
      <div
        className="absolute inset-0 bg-black/50"
        aria-hidden="true"
        onClick={() => {
          if (closeOnBackdrop) onClose();
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-[95%] sm:w-full ${sizeToClasses[size]} ${
          size === 'full' ? 'h-auto' : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`inline-flex max-h-[80vh] sm:max-h-[90vh] flex-col bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] rounded-xl sm:rounded-2xl w-full ${
            className?.includes('overflow-visible')
              ? 'overflow-visible'
              : 'overflow-hidden'
          } ${className ?? ''}`}
        >
          {(title || showCloseButton) && (
            <header className="flex items-start justify-between gap-2 border-b border-neutral-200 px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                {title && (
                  <h2 className="text-xl font-medium text-stone-950 truncate">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="text-sm text-slate-600 mt-1 truncate">
                    {description}
                  </p>
                )}
              </div>
              {showCloseButton && (
                <IoIosCloseCircle
                  size={20}
                  className="cursor-pointer"
                  onClick={onClose}
                />
              )}
            </header>
          )}

          <main
            className={`flex-1 p-4 sm:p-5 ${
              contentClassName?.includes('overflow-visible')
                ? 'overflow-visible'
                : 'overflow-y-auto'
            } ${contentClassName ?? ''} no-scrollbar scroll-smooth`}
          >
            {children}
          </main>

          {footer && (
            <footer className="border-t border-neutral-200 rounded-xl px-4 py-3 sm:px-5 sm:py-4 bg-white">
              {footer}
            </footer>
          )}
        </div>
      </div>
    </div>,
    container
  );
};

export default Modal;
