import { useDispatch } from 'react-redux';
import { setMessage, setSeverity } from '../store/slices/userSlice';

export const useSnackbar = () => {
  const dispatch = useDispatch();

  const showMessage = (
    message: string,
    severity: 'success' | 'error' | 'info' | 'warning'
  ) => {
    dispatch(setMessage(message));
    dispatch(setSeverity(severity));
  };

  return { showMessage };
};
