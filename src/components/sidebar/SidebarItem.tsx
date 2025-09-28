import { setActiveMenu } from '../../store/slices/menuSlice';
import type { RootState } from '../../store/store';
import type { SidebarItemProps } from '../../types/layout.types';
import { useDispatch, useSelector } from 'react-redux';

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, onClick }) => {
  const dispatch = useDispatch();
  const { activeMenu } = useSelector((state: RootState) => state.menu);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dispatch(setActiveMenu(label));
    onClick?.(e);
  };

  return (
    <button
      onClick={handleClick}
      className={`flex gap-2.5 items-center p-2.5 cursor-pointer w-full max-md:w-full max-sm:p-2 rounded-xl transition-colors ${
        activeMenu === label
          ? 'bg-orange-550 text-white'
          : 'hover:bg-orange-200 text-stone-950'
      }`}
    >
      <div className="flex-shrink-0">{icon}</div>
      <span className={`text-sm max-sm:text-lg text-left font-medium`}>
        {label}
      </span>
    </button>
  );
};

export default SidebarItem;
