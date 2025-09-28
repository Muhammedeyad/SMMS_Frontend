import React, { useEffect, useState } from 'react';
import UserLoginForm from '../../components/login-form/UserLoginForm';
import { useDispatch, useSelector } from 'react-redux';
import { authenticate, setTokenData } from './authenticate';
import { useNavigate } from 'react-router-dom';
import type { UserLoginFormValues } from '../../types/login.types';
import { apiHandler } from '../../utils/api-handler';
import { devoteeLogin, getUserRoles } from '../../services/auth-services';
import type { RootState } from '../../store/store';
import { setPartialUserData } from '../../store/slices/userSlice';
import { getDevoteeDetails } from '../../services/devotee-registration';

const UserLogin: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { user_id } = useSelector((state: RootState) => state.user.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleUserLogin = async (value: UserLoginFormValues) => {
    const response = await apiHandler(() => devoteeLogin(value), {
      onLoadingChange: setLoading,
      onError: (message) => {
        setErrorMessage(message);
      },
    });
    setTokenData(response, dispatch, setErrorMessage);
    dispatch(setPartialUserData({ devotee_id: response.devotee_id }));
    const userData = await apiHandler(
      () => getDevoteeDetails(response.devotee_id),
      {
        onLoadingChange: setLoading,
        onError: (error) => {
          setErrorMessage(error);
        },
      }
    );
    dispatch(
      setPartialUserData({
        name: userData.devotee_name,
        phone: userData.mobile_number_1,
      })
    );
  };

  useEffect(() => {
    const fetchRolesData = async () => {
      if (!user_id) {
        return;
      }
      const roleData = await apiHandler(() => getUserRoles(user_id), {
        onLoadingChange: setLoading,
        onError: (message) => {
          setErrorMessage(message);
        },
      });
      await authenticate(
        roleData.roles[0].id,
        dispatch,
        setLoading,
        setErrorMessage,
        navigate
      );
    };
    fetchRolesData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user_id]);

  return (
    <div className="w-full max-w-full">
      <UserLoginForm
        onSubmit={handleUserLogin}
        errorMessage={errorMessage}
        loading={loading}
      />
    </div>
  );
};

export default UserLogin;
