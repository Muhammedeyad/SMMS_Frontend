export const _2XX_SUCCESS = {
  FETCH_SUCCESS: {
    status: 200,
    message: 'success',
  },
  CREATE_SUCCESS: {
    status: 201,
    message: 'success',
  },
  UPDATE_SUCCESS: {
    status: 200,
    message: 'success',
  },
  DELETE_SUCCESS: {
    status: 200,
    message: 'success',
  },
};

export const _4XX_ERRORS = {
  BAD_REQUEST: {
    status: 400,
    message: 'Bad Request',
  },
  UNAUTHORIZED: {
    status: 401,
    message: 'Unauthorized',
  },
  LOGIN_UNAUTHORIZED: {
    status: 401,
    message: 'Invalid credentials',
  },
  INVALID_TOKEN: {
    status: 401,
    message: 'Token validation failed',
  },
  ACCESS_TOKEN_EXPIRED: {
    status: 401,
    error_code: 'AUTH_TOKEN_EXPIRED',
    message: 'Token Expired',
  },
  CANCELLED: {
    code: 'ERR_CANCELED',
    message: 'canceled',
  },
};

export const API_RESPONSE_ERROR_MESSAGES = {
  BAD_REQUEST: 'Bad Request',
  INVALID_TOKEN: 'Invalid Token',
  ACCESS_TOKEN_EXPIRED: 'Access Token Expired',
};
