import { HiMiniFire } from 'react-icons/hi2';
import { pathname } from '../constants/common-constants';
import PoojaBooking from '../pages/pooja-management/pooja-booking';
import DevoteeList from '../pages/devotee-management/DevoteeList';
import DevoteeForm from '../pages/devotee-registration';
import BranchDevoteeForm from '../pages/devotee-management/BranchDevoteeForm';
import { FaSquarePlus } from 'react-icons/fa6';

export const menuMapper = {
  [pathname.DEVOTEE.INFORMATION]: {
    element: <DevoteeForm />,
    icon: <FaSquarePlus />,
  },
  [pathname.DEVOTEE.MANAGEMENT]: {
    element: <DevoteeList />,
    icon: <FaSquarePlus />,
    additionalElements: [
      {
        element: <BranchDevoteeForm />,
        path: pathname.DEVOTEE.UPDATE_BY_BRANCH,
        icon: <FaSquarePlus />,
      },
      {
        element: <BranchDevoteeForm />,
        path: pathname.DEVOTEE.CREATE_BY_BRANCH,
        icon: <FaSquarePlus />,
      },
    ],
  },
  [pathname.POOJA.BOOKING]: {
    element: <PoojaBooking />,
    icon: <HiMiniFire />,
  },
};
