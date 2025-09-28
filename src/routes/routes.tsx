import { Route, Routes } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import AuthLayout from '../layouts/AuthLayout';
import UserLogin from '../pages/login/UserLogin';
import AdminLogin from '../pages/login/AdminLogin';
import MenuBasedRouter from './MenuBasedRouter';
import DevoteeForm from '../pages/devotee-registration';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<UserLogin />} />
        <Route path="admin" element={<AdminLogin />} />
      </Route>
      <Route path="/devotee-register" element={<AppLayout />}>
        <Route index element={<DevoteeForm />} />
      </Route>
      <Route path="/*" element={<MenuBasedRouter />} />
    </Routes>
  );
};

export default AppRoutes;
