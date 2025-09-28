import { RiCloseLine, RiMenuLine, RiPulseLine } from 'react-icons/ri';
import SidebarItem from './SidebarItem';
import SidebarSection from './SidebarSection';
import { useState } from 'react';
import ProfileItem from './ProfileItem';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { setActiveMenu } from '../../store/slices/menuSlice';
import { menuMapper } from '../../routes/MenuMapper';

const logo = '/main_image.png';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { menuData } = useSelector((state: RootState) => state.menu);
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  return (
    <>
      <div className="md:hidden flex items-center justify-between pb-4 md:p-4">
        <div className="flex gap-4 items-center">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <div className="flex flex-col">
            <p className="text-base font-extrabold">Kanchi Mutt</p>
            <span className="text-xs">Kanchimutt</span>
          </div>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={16} />}
        </button>
      </div>
      <div className="hidden md:flex md:flex-col justify-between w-3/12 max-w-1/4 px-3 pt-2 h-full">
        <div className="flex flex-col h-full min-h-0">
          <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
            <img src={logo} alt="logo" className="w-20 h-25" />
            <div className="flex flex-col gap-1 text-left">
              <p className="text-xl font-extrabold">Kanchi Mutt</p>
              <span className="text-xs">Kanchimutt</span>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
            {menuData?.length > 0 ? (
              menuData.map((menu) => (
                <SidebarSection key={menu.id} title={menu.menu_name}>
                  {menu.sub_menus.map((subMenu) => {
                    const menuIcon = menuMapper[subMenu.sub_menu_url]?.icon;
                    return (
                      <SidebarItem
                        key={subMenu.id}
                        icon={menuIcon ?? <RiPulseLine />}
                        label={subMenu.sub_menu_name}
                        onClick={() => {
                          dispatch(setActiveMenu(subMenu.sub_menu_name));
                          if (menuMapper[subMenu.sub_menu_url])
                            navigate(subMenu.sub_menu_url);
                        }}
                      />
                    );
                  })}
                </SidebarSection>
              ))
            ) : (
              <SidebarSection key={1} title="Devotee">
                <SidebarItem
                  key={1}
                  icon={<RiPulseLine />}
                  label="Devotee Register"
                  onClick={() => {}}
                />
              </SidebarSection>
            )}
          </div>
        </div>
        {isAuthenticated && <ProfileItem />}
      </div>
    </>
  );
};

export default Sidebar;
