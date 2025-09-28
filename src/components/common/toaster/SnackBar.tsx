import { Snackbar, Alert, type AlertColor } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../../store/store';
import { resetMessage } from '../../../store/slices/userSlice';

const SnackBar: React.FC = () => {
  const dispatch = useDispatch();
  const { message, severity } = useSelector((state: RootState) => state.user);

  const handleClose = () => {
    dispatch(resetMessage());
  };
  if (!severity) return null;
  return (
    <Snackbar
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={!!message}
      onClose={handleClose}
      message={<Alert severity={severity as AlertColor}>{message}</Alert>}
      key={Date.now()}
      autoHideDuration={3000}
    />
  );
};

export default SnackBar;
