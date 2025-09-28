import type { ApiHandlerOptions } from '../types/errors.types';
import { _4XX_ERRORS } from './api-error-constants';
import { errorHandler, getErrorMessage } from './error-handler';

let apiQueueCount = 0;
let startTime = 0;
const MINIMUM_LOADING_DURATION = 300; // in ms

function startLoadingHandler(
  onLoadingChange?: React.Dispatch<React.SetStateAction<boolean>>
) {
  startTime = Date.now();
  onLoadingChange?.(true);
}

async function stopLoadingHandler(
  onLoadingChange?: React.Dispatch<React.SetStateAction<boolean>>
) {
  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, MINIMUM_LOADING_DURATION - elapsed);

  if (remaining > 0) {
    await new Promise((resolve) => setTimeout(resolve, remaining));
  }

  onLoadingChange?.(false);
}

function handleApiError<T>(
  error: unknown,
  onError?: (message: string) => void
): T | undefined {
  const errorResponse = errorHandler(error);
  const displayMessage = getErrorMessage(errorResponse);
  if (
    errorResponse.code === _4XX_ERRORS.CANCELLED.code &&
    errorResponse.message === _4XX_ERRORS.CANCELLED.message
  ) {
    return;
  }
  onError?.(displayMessage);
}

export async function apiHandler<T>(
  apiFunc: () => Promise<T>,
  { handleLoading = true, onLoadingChange, onError }: ApiHandlerOptions = {}
): Promise<T> {
  try {
    if (handleLoading && onLoadingChange) {
      if (apiQueueCount === 0) {
        startLoadingHandler(onLoadingChange);
      }
      apiQueueCount++;
    }

    const response = await apiFunc();
    return response;
  } catch (error) {
    handleApiError(error, onError);
    throw error;
  } finally {
    if (handleLoading && onLoadingChange) {
      apiQueueCount = Math.max(0, apiQueueCount - 1);
      if (apiQueueCount === 0) {
        await stopLoadingHandler(onLoadingChange);
      }
    }
  }
}
