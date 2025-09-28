import Sidebar from '../components/sidebar/Sidebar';
import { Outlet } from 'react-router-dom';
import Header from '../components/header/Header';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import SnackBar from '../components/common/toaster/SnackBar';
import PoojaList from '../pages/admin/pooja-management/PoojaList';
import UserList from '../pages/admin/user-management/UserList';
import BranchList from '../pages/admin/branch-management/BranchList';

const AppLayout: React.FC = () => {
  const { icon, title, description, additionalContent } = useSelector(
    (state: RootState) => state.header
  );

  return (
    <>
      <SnackBar />
      <div className="flex flex-col md:flex-row w-full h-full min-w-0">
        <Sidebar />
        <div className="flex flex-col w-full h-full min-h-0 min-w-0 p-4 sm:p-6 bg-white rounded-none sm:rounded-lg overflow-hidden">
          <Header
            icon={icon}
            title={title}
            description={description}
            additionalContent={additionalContent}
          />
          <div className="flex-1 min-h-0 min-w-0 text-sm overflow-hidden">
            <div className="w-full h-full min-w-0 overflow-auto no-scrollbar">
              {/* <Outlet /> */}
              {/* <PoojaList/> */}
              {/* <UserList/> */}
            
              <BranchList/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppLayout;
