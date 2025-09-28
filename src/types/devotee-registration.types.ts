import { Dayjs } from 'dayjs';
import type { OptionBase } from './common.types';

export type ObjectKeys<T> = {
  [K in keyof T]: T[K] extends object ? K : never;
}[keyof T];

export interface PersonalInformationState {
  devotee_name: string;
  email: string;
  mobile_number_1: string;
  date_of_birth: Dayjs | null;
  gender: { label: string; value: string } | null;
  mobile_number_2: string;
  address_line_1: string;
  address_line_2: string;
  address_line_3: string;
  city: string;
  state: { label: string; value: string } | null;
  pincode: string;
  role_name?: string;
  is_active: number;
}

export interface PersonalInformationProps {
  devoteeId?: number | null;
  onNextClick: (step: number) => void;
  isUpdateMode?: boolean;
  isCreateMode?: boolean;
}

export interface ProfessionalDetailState {
  occupation: OptionBase | null;
  company: string;
  company_city: string;
  education: string;
  designation: string;
}

export interface ProfessionalDetailsProps {
  onNextClick: (step: number) => void;
  devotee_id: number | null;
  isUpdateMode?: boolean;
  disabled?: boolean;
}

export interface JatagamNativityDetailState {
  star: string;
  lunar_month: string;
  birth_year_tamil: string;
  gothram: string;
  other_gothram: string;
  marital_status: OptionBase | null;
  marriage_date: Dayjs | null;
  father_native_place: string;
  mother_native_place: string;
  kuladeivam_known: OptionBase | null;
  kuladeivam_deity: string;
  kuladeivam_temple: string;
  is_active: number;
}

export interface JatagamNativityDetailsProps {
  onNextClick: (step: number) => void;
  devotee_id: number | null;
  isUpdateMode?: boolean;
  disabled?: boolean;
}

export interface AdditionalDetailState {
  devotee_category_id: OptionBase | null;
  devotee_type_id: OptionBase | null;
  volunteer_interest: OptionBase | null;
  travel_volunteer: OptionBase | null;
  volunteer_hours_available: number;
  is_self_sponsored: OptionBase | null;
  volunteer_type: OptionBase | null;
  is_active: OptionBase | null;
}

export interface AdditionalDetailsProps {
  onNextClick: (step: number) => void;
  devotee_id: number | null;
  isUpdateMode?: boolean;
  disabled?: boolean;
}

export type FamilyDetailState = {
  user_name: string;
  devotee_name: string;
  mobile: string;
  email: string;
  date_of_birth: Dayjs | null;
  role_name: string;
  first_devotee_id: number;
  relationship_type_id: OptionBase | null;
  is_active: OptionBase | null;
};

export interface FamilyDetailsFormProps {
  devotee_id: number | null;
  isUpdateMode?: boolean;
  disabled?: boolean;
}

export interface PersonalInformationRequestBody
  extends Omit<PersonalInformationState, 'date_of_birth' | 'gender' | 'state'> {
  state_id: string;
  gender: string;
  date_of_birth: string;
}

export interface ProfessionalDetailRequestBody
  extends Omit<ProfessionalDetailState, 'occupation'> {
  occupation_id: string;
  devotee_id: number;
  is_active: number;
}

export interface JatagamNativityDetailRequestBody
  extends Omit<
    JatagamNativityDetailState,
    'marital_status' | 'marriage_date' | 'kuladeivam_known'
  > {
  kuladeivam_known: number;
  marital_status: string;
  marriage_date: string;
  devotee_id: number;
}

export interface AdditionalDetailRequestBody {
  devotee_id: number;
  devotee_category_id: number;
  devotee_type_id: number;
  volunteer_type: string;
  is_active: number;
  volunteer_interest: number;
  travel_volunteer: number;
  is_self_sponsored: number;
  volunteer_hours_available: number;
}

export interface FamilyDetailRequestBody
  extends Omit<
    FamilyDetailState,
    'relationship_type_id' | 'is_active' | 'date_of_birth' | 'devotee_id'
  > {
  relationship_type_id: number;
  date_of_birth: string;
  is_active: number;
  first_devotee_id: number;
}

interface AddressResponseBody {
  id: number;
  devotee_id: number;
  address_line_1: string;
  address_line_2: string;
  address_line_3: string;
  city: string;
  state_id: number;
  state_name: string;
  pincode: string;
  address_type: string;
  is_primary: number;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
}
export interface PersonalInformationResponseBody {
  id: number;
  devotee_name: string;
  date_of_birth: string;
  gender: string;
  mobile_number_1: string;
  mobile_number_2: string | null;
  email: string;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
  version: number;
  address: AddressResponseBody | null;
}

export interface ProfessionalDetailResponseBody {
  id: number;
  devotee_id: number;
  occupation_id: number;
  occupation_name: string;
  company: string;
  company_city: string | null;
  education: string;
  designation: string;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
}

export interface JatagamNativityDetailResponseBody {
  devotee_id: number;
  jatakam: {
    id: number;
    devotee_id: number;
    star: string;
    lunar_month: string;
    birth_year_tamil: string;
    gothram: string;
    other_gothram: string | null;
    marital_status: string;
    marriage_date: string;
    is_active: number;
    created_by: number;
    created_date: string;
    modified_by: number | null;
    modified_date: string | null;
  };
  nativity: {
    id: number;
    devotee_id: number;
    father_native_place: string | null;
    mother_native_place: string | null;
    kuladeivam_known: number;
    kuladeivam_deity: string | null;
    kuladeivam_temple: string | null;
    is_active: number;
    created_by: number;
    created_date: string;
    modified_by: number | null;
    modified_date: string | null;
  };
}

export interface AdditionalDetailResponseBody {
  id: number;
  devotee_id: number;
  devotee_type_id: number;
  devotee_type_name: string;
  devotee_category_id: number;
  devotee_category_name: string;
  volunteer_interest: number;
  travel_volunteer: number;
  volunteer_hours_available: number;
  is_self_sponsored: number;
  volunteer_type: string;
  availability_notes: null;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
}

export interface FamilyDetailResponseBody {
  id: number;
  devotee_name: string;
  mobile1: string;
  relation_type: string;
  email: string;
  dob: string;
  status: number;
}
