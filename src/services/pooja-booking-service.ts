import { axiosInstance } from '../configs/axios-config';
import type { AxiosRequestConfig } from 'axios';
import type { PoojaSearchResponse } from '../types/pooja-booking.types';
import { API_END_POINTS } from '../utils/api-end-points';

export const getPoojaDetailsBySearch = async (
  search: string,
  options?: AxiosRequestConfig
): Promise<PoojaSearchResponse[]> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.POOJA.SEARCH_POOJA}`,
    {
      params: {
        pooja_display_name: search,
      },
      signal: options?.signal,
    }
  );
  return response.data.data;
};

export const createPoojaBooking = async (data: unknown) => {
  const response = await axiosInstance.post(
    `${API_END_POINTS.POOJA.CREATE_POOJA_BOOKING}`,
    data
  );
  return response.data.data;
};

export const createPoojaPaymentReceipt = async (data: unknown) => {
  const response = await axiosInstance.post(
    `${API_END_POINTS.POOJA.POOJA_PAYMENT}`,
    data
  );
  return response.data.data;
};
