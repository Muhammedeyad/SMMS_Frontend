export interface ApiErrorResponse {
  message?: string;
  [key: string]: unknown;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
}

export interface ApiHandlerOptions {
  /**
   * If true, this will handle loading state for api by queueing api calls.
   * Defaults to true.
   */
  handleLoading?: boolean;

  /**
   * Accepts local loading boolean state which could be used specifically.
   * Optional
   */
  onLoadingChange?: React.Dispatch<React.SetStateAction<boolean>>;

  /**
   * Accepts local error message state which could be used specifically.
   * Optional
   */
  onError?: (message: string) => void;
}
