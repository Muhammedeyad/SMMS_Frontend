import type {
  AdditionalDetailState,
  FamilyDetailState,
  JatagamNativityDetailState,
  PersonalInformationState,
  ProfessionalDetailState,
} from './devotee-registration.types';
import type { Menu } from './login.types';

export type UserSliceState = {
  user: {
    user_id: number | null;
    role_id: number | null;
    devotee_id: number | null;
    branch_id: number | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    image: string | null;
  };
  token: {
    accessToken: string | null;
    refreshToken: string | null;
  };
  isAuthenticated: boolean;
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning' | null;
};

export type MenuSliceState = {
  activeMenu: string;
  menuData: Menu[];
};

export type DevoteeRegistrationState = {
  devoteeId: number;
  personalInformation: PersonalInformationState;
  professionalDetails: ProfessionalDetailState;
  jatagamNativityDetails: JatagamNativityDetailState;
  additionalDetails: AdditionalDetailState;
  familyDetails: FamilyDetailState;
};
