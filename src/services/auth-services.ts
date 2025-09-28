import { axiosInstance } from '../configs/axios-config';
import { API_END_POINTS } from '../utils/api-end-points';
import type {
  AdminLoginRequestBody,
  DevoteeLoginRequestBody,
  DevoteeLoginResponse,
  RBACResponse,
  UserRolesResponse,
} from '../types/login.types';
import type { BranchResponse } from '../types/branch.types';
import store from '../store/store';

export const refreshTokenApi = async () => {
  const refreshToken = store.getState().user.token.refreshToken;
  const response = await axiosInstance.post(
    API_END_POINTS.AUTH.REFRESH_TOKEN,
    { refresh_token: refreshToken }
    // { headers: { Authorization: `Bearer ${refreshToken}` } }
  );
  return response.data.data[0];
};

export const devoteeLogin = async (
  values: DevoteeLoginRequestBody
): Promise<DevoteeLoginResponse> => {
  const response = await axiosInstance.post(
    API_END_POINTS.AUTH.DEVOTEE_LOGIN,
    values
  );
  return response.data.data[0];
};

export const adminLogin = async (values: AdminLoginRequestBody) => {
  const response = await axiosInstance.post(
    API_END_POINTS.AUTH.ADMIN_LOGIN,
    values
  );
  return response.data.data[0];
};

export const getRbacData = async (roleId: number): Promise<RBACResponse> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.AUTH.GET_RBAC_DATA}${roleId}${API_END_POINTS.AUTH.MENU_ACCESS}`
  );
  return response.data.data[0];
};

export const getUserRoles = async (
  userId: number
): Promise<UserRolesResponse> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.AUTH.GET_USER_ROLES}${userId}${API_END_POINTS.AUTH.ROLES}`
  );
  return response.data.data[0];
};

export const getBranchesByUser = async (
  userId: number
): Promise<BranchResponse[]> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.AUTH.GET_BRANCHES_BY_USER}${userId}`
  );
  return response.data.data;
};
