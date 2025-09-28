import axios from 'axios';
import store from '../store/store';
import { _4XX_ERRORS } from '../utils/api-error-constants';
import { API_END_POINTS } from '../utils/api-end-points';
import { checkErrorMatch } from '../utils/error-handler';
import { refreshTokenApi } from '../services/auth-services';
import { setToken } from '../store/slices/userSlice';

const API_AUTH_URL = import.meta.env.VITE_API_BASE_URL;

let isRefreshing = false;
let refreshTokenSubscribers: ((token: string | null) => void)[] = [];

export const axiosInstance = axios.create({
  baseURL: API_AUTH_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = store.getState()?.user?.token?.accessToken;
    if (
      config.url !== API_END_POINTS.AUTH.DEVOTEE_LOGIN ||
      config.url !== API_END_POINTS.AUTH.ADMIN_LOGIN
    ) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error status is 401 and the message is about token expiration
    if (
      checkErrorMatch(
        error,
        _4XX_ERRORS.ACCESS_TOKEN_EXPIRED.status,
        _4XX_ERRORS.ACCESS_TOKEN_EXPIRED.error_code
      )
    ) {
      // Avoid infinite loop: Check if we are already trying to refresh the token
      if (!originalRequest._retry) {
        originalRequest._retry = true;

        if (!isRefreshing) {
          isRefreshing = true;
          try {
            const token = await refreshTokenApi();

            const { access_token, refresh_token } = token;

            store.dispatch(
              setToken({
                accessToken: access_token,
                refreshToken: refresh_token,
              })
            );

            axiosInstance.defaults.headers['Authorization'] =
              `Bearer ${access_token}`;

            refreshTokenSubscribers.forEach((callback) =>
              callback(access_token)
            );
            refreshTokenSubscribers = [];

            originalRequest.headers.Authorization = `Bearer ${access_token}`;
            return axiosInstance(originalRequest);
          } catch (refreshTokenError) {
            isRefreshing = false;
            refreshTokenSubscribers.forEach((callback) => callback(null));
            refreshTokenSubscribers = [];
            // sessionLogout();
            return Promise.reject(refreshTokenError);
          } finally {
            isRefreshing = false;
          }
        } else {
          return new Promise((resolve, reject) => {
            refreshTokenSubscribers.push((newToken: string | null) => {
              if (newToken === null) {
                reject(new Error('Token refresh failed'));
              } else {
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                resolve(axiosInstance(originalRequest));
              }
            });
          });
        }
      }
    } else if (
      error.response &&
      error.response.status === _4XX_ERRORS.UNAUTHORIZED.status &&
      error.response.data.error_code !== _4XX_ERRORS.LOGIN_UNAUTHORIZED.message
    ) {
      //   sessionLogout();
    }

    return Promise.reject(error);
  }
);
