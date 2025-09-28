import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { FaRegCircleUser } from 'react-icons/fa6';
import { IoLogOutOutline } from 'react-icons/io5';
import useLogout from '../../hooks/useLogout';

const ProfileItem: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.user);
  const logout = useLogout();

  return (
    <div className="flex gap-8 items-center bg-white rounded-xl pl-6 pr-2 py-2">
      {user.image ? <img src="" alt="" /> : <FaRegCircleUser size={35} />}
      <div className="flex flex-col">
        <span className="font-bold">{user.email ?? 'User@123'}</span>
        <span className="text-sm">{user.name ?? 'User'}</span>
      </div>
      <button>
        <IoLogOutOutline className="cursor-pointer" onClick={() => logout()} />
      </button>
    </div>
  );
};

export default ProfileItem;
