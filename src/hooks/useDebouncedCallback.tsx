import { useEffect, useMemo, useRef } from 'react';

export function useDebouncedCallback<TArgs extends unknown[]>(
  callback: (...args: [...TArgs, AbortSignal?]) => void,
  delayMs: number
): (...args: TArgs) => void {
  const callbackRef = useRef(callback);
  const timeoutRef = useRef<number | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  // Keep the latest callback reference
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  return useMemo(() => {
    return (...args: TArgs) => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      timeoutRef.current = window.setTimeout(() => {
        controllerRef.current = new AbortController();
        callbackRef.current(...args, controllerRef.current.signal);
      }, delayMs);
    };
  }, [delayMs]);
}
