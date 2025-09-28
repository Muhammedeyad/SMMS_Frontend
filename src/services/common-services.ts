import { axiosInstance } from '../configs/axios-config';
import { API_END_POINTS } from '../utils/api-end-points';

export const getAllStates = async () => {
  const response = await axiosInstance.get(
    API_END_POINTS.COMMON.GET_ALL_STATES
  );
  return response.data.data;
};

export const getAllOccupations = async () => {
  const response = await axiosInstance.get(
    API_END_POINTS.COMMON.GET_ALL_OCCUPATIONS
  );
  return response.data.data;
};

export const getAllRelations = async () => {
  const response = await axiosInstance.get(
    API_END_POINTS.COMMON.GET_ALL_RELATIONS
  );
  return response.data.data;
};
