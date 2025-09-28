// User Login Form Values
export interface UserLoginFormValues {
  mobile: string;
  password: string;
  remember_me: boolean;
}

// Admin Login Form Values
export interface AdminLoginFormValues {
  email: string;
  password: string;
  remember_me: boolean;
}

// User Login Form Props
export interface UserLoginFormProps {
  onSubmit: (value: UserLoginFormValues) => void;
  loading?: boolean;
  errorMessage?: string;
}

// Admin Login Form Props
export interface AdminLoginFormProps {
  onSubmit: (value: AdminLoginFormValues) => void;
  loading?: boolean;
  errorMessage?: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export type AdminLoginResponse = LoginResponse;

export interface DevoteeLoginResponse extends LoginResponse {
  devotee_id: number;
}
export interface DevoteeLoginRequestBody {
  mobile: string;
  password: string;
}

export interface AdminLoginRequestBody {
  username: string;
  password: string;
}

export interface SubMenu {
  id: number;
  sub_menu_name: string;
  sub_menu_slug: string;
  sub_menu_url: string;
  sub_menu_class_icon: string | null;
  order: number;
  is_active: number;
}

export interface Menu {
  id: number;
  menu_name: string;
  menu_slug: string;
  menu_url: string;
  menu_class_icon: string | null;
  module_name: string;
  display_order: number;
  is_active: number;
  sub_menus: SubMenu[];
}

export interface RBACResponseItem {
  user_id: number;
  role_id: number;
  role_name: string;
  menus: Menu[];
}

export type RBACResponse = RBACResponseItem;

export interface UserRole {
  id: number;
  role_name: string;
  description: string | null;
  is_active: number;
}

export type UserRolesResponse = {
  user_id: number;
  roles: UserRole[];
};

// Role types for role selection
export type UserRoleType = 'Admin' | 'BranchUser';

// Role selection modal props
export interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoleSelect: (role: UserRoleType) => void;
  availableRoles: UserRoleType[];
}

// Devotee data types for transformation
export interface DevoteePersonalData {
  id: number;
  devotee_name: string;
  email: string;
  mobile_number_1: string;
  mobile_number_2?: string;
  date_of_birth: string;
  gender?: string;
  is_active: number;
  address?: DevoteeAddress;
}

export interface DevoteeAddress {
  address_line_1?: string;
  address_line_2?: string;
  address_line_3?: string;
  city?: string;
  state_id?: number;
  pincode?: string;
}

export interface DevoteeProfessionalData {
  occupation?: string;
  company?: string;
  city?: string;
  education?: string;
  designation?: string;
  annual_income?: string;
  work_address_line_1?: string;
  work_address_line_2?: string;
  work_address_line_3?: string;
  work_city?: string;
  work_state_id?: number;
  work_pincode?: string;
  is_active?: number;
}

export interface DevoteeJatagamData {
  star?: string;
  lunar_month?: string;
  birth_year_tamil?: string;
  gothram?: string;
  other_gothram?: string;
  marital_status?: string;
  marriage_date?: string;
  birth_place?: string;
  birth_time?: string;
  birth_star?: string;
  birth_lagnam?: string;
  rasi?: string;
  nakshatram?: string;
  kuladeivam?: string;
  father_native_place?: string;
  mother_native_place?: string;
  kuladeivam_known?: number;
  kuladeivam_deity?: string;
  kuladeivam_temple?: string;
  is_active?: number;
}

export interface DevoteeAdditionalData {
  devotee_category?: string;
  devotee_type?: string;
  devotee_category_id?: number;
  devotee_type_id?: number;
  special_skills?: string;
  interests?: string;
  previous_volunteer_experience?: string;
  languages_known?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
  medical_conditions?: string;
  dietary_restrictions?: string;
  accessibility_needs?: string;
  volunteer_interest?: string;
  travel_volunteer?: string;
  volunteer_hours_available?: number;
  is_self_sponsored?: number;
  volunteer_type?: string;
  is_active?: number;
}

export interface DevoteeFamilyData {
  relationship_type_id?: number;
  devotee_name?: string;
  user_name?: string;
  mobile?: string;
  email?: string;
  date_of_birth?: string;
  occupation?: string;
  role_name?: string;
  first_devotee_id?: number;
  is_active?: number;
}
