import { useSelector } from 'react-redux';
import { Fragment } from 'react';
import type { RootState } from '../store/store';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRouter';
import AppLayout from '../layouts/AppLayout';
import { menuMapper } from './MenuMapper';

const MenuBasedRouter: React.FC = () => {
  const { menuData } = useSelector((state: RootState) => state.menu);
  const { accessToken } = useSelector((state: RootState) => state.user.token);

  if (!accessToken) {
    return <Navigate to={`/`} replace />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {menuData?.length > 0 &&
          menuData.map((menu) =>
            menu.sub_menus.map((subMenu) => {
              const subMenuElement = menuMapper[subMenu.sub_menu_url];

              const additionalRoutes = subMenuElement?.additionalElements?.map(
                (additionalElement) => (
                  <Route
                    key={additionalElement.path}
                    path={additionalElement.path}
                    element={additionalElement.element}
                  />
                )
              );

              return (
                <Fragment key={subMenu.id}>
                  <Route
                    path={subMenu.sub_menu_url}
                    element={subMenuElement?.element ?? <></>}
                  />
                  {additionalRoutes}
                </Fragment>
              );
            })
          )}
      </Route>
    </Routes>
  );
};

export default MenuBasedRouter;
