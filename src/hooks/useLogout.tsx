import { useDispatch } from 'react-redux';
import { persistor } from '../store/store';
import { useNavigate } from 'react-router-dom';
import { resetUser } from '../store/slices/userSlice';
import { resetMenu } from '../store/slices/menuSlice';
import { resetAll } from '../store/slices/devotee-registration-slice';
import { resetHeader } from '../store/slices/headerSlice';
import { pathname } from '../constants/common-constants';

const useLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = async () => {
    dispatch(resetUser());
    dispatch(resetMenu());
    dispatch(resetAll());
    dispatch(resetHeader());
    persistor.purge();
    sessionStorage.clear();

    localStorage.clear();
    navigate(pathname.AUTH.LOGIN);
  };

  return logout;
};

export default useLogout;
