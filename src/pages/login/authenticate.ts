import type { Dispatch } from '@reduxjs/toolkit';
import {
  setIsAuthenticated,
  setPartialUserData,
  setToken,
} from '../../store/slices/userSlice';
import { tokenDecoder } from '../../utils/token-decoder';
import { apiHandler } from '../../utils/api-handler';
import { getRbacData } from '../../services/auth-services';
import { setActiveMenu, setMenuData } from '../../store/slices/menuSlice';
import type { LoginResponse } from '../../types/login.types';
import type { NavigateFunction } from 'react-router-dom';
import { API_RESPONSE_ERROR_MESSAGES } from '../../utils/api-error-constants';

export const authenticate = async (
  roleId: number,
  dispatch: Dispatch,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
  setErrorMessage: (message: string) => void,
  navigate: NavigateFunction
) => {
  dispatch(
    setPartialUserData({
      role_id: roleId,
    })
  );

  const rbacData = await apiHandler(() => getRbacData(roleId), {
    onLoadingChange: setLoading,
    onError: (message) => {
      setErrorMessage(message);
    },
  });

  dispatch(setMenuData(rbacData.menus));
  navigate(rbacData.menus[0].sub_menus[0].sub_menu_url);
  dispatch(setActiveMenu(rbacData.menus[0].sub_menus[0].sub_menu_name));
};

export const setTokenData = (
  loginResponse: LoginResponse,
  dispatch: Dispatch,
  setErrorMessage: (message: string) => void
) => {
  dispatch(
    setToken({
      accessToken: loginResponse.access_token,
      refreshToken: loginResponse.refresh_token,
    })
  );
  dispatch(setIsAuthenticated(true));
  const data = tokenDecoder(loginResponse.access_token);
  if (!data?.uid) {
    setErrorMessage(API_RESPONSE_ERROR_MESSAGES.INVALID_TOKEN);
    return;
  }
  dispatch(
    setPartialUserData({
      user_id: data?.uid,
    })
  );
};
