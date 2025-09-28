import axios, { AxiosError } from 'axios';
import type { ApiError, ApiErrorResponse } from '../types/errors.types';
import { API_RESPONSE_ERROR_MESSAGES } from './api-error-constants';

export const errorHandler = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    return {
      message:
        axiosError.response?.data?.message ??
        axiosError.message ??
        'Unexpected error occurred',
      status: axiosError.response?.status,
      code: axiosError.code,
      details: axiosError.response?.data,
    };
  }
  return {
    message: error instanceof Error ? error.message : 'Unknown error',
  };
};

export const getErrorMessage = (errorResponse: { message: string }): string => {
  const errorMessage =
    errorResponse.message as keyof typeof API_RESPONSE_ERROR_MESSAGES;
  const errMessage = API_RESPONSE_ERROR_MESSAGES[errorMessage] ?? errorMessage;

  return errMessage?.toString() ?? 'Unknown error';
};

// helper function to check error code, status and messages
export const checkErrorMatch = (
  error: AxiosError<ApiErrorResponse>,
  status: number,
  error_code: string
): boolean =>
  !!error.response &&
  error.response.status === status &&
  error.response.data.error_code === error_code;
