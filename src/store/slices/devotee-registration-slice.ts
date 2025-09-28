import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DevoteeRegistrationState } from '../../types/store.types';
import type {
  AdditionalDetailState,
  FamilyDetailState,
  JatagamNativityDetailState,
  ObjectKeys,
  PersonalInformationState,
  ProfessionalDetailState,
} from '../../types/devotee-registration.types';

const initialPersonalInformation: PersonalInformationState = {
  devotee_name: '',
  email: '',
  mobile_number_1: '',
  date_of_birth: null,
  gender: null,
  mobile_number_2: '',
  address_line_1: '',
  address_line_2: '',
  address_line_3: '',
  city: '',
  state: null,
  pincode: '',
  role_name: '',
  is_active: 1,
};

const initialProfessionalDetails: ProfessionalDetailState = {
  occupation: null,
  company: '',
  company_city: '',
  education: '',
  designation: '',
};

const initialJatagamNativityDetails: JatagamNativityDetailState = {
  star: '',
  lunar_month: '',
  birth_year_tamil: '',
  gothram: '',
  other_gothram: '',
  marital_status: null,
  marriage_date: null,
  father_native_place: '',
  mother_native_place: '',
  kuladeivam_known: null,
  kuladeivam_deity: '',
  kuladeivam_temple: '',
  is_active: 0,
};

const initialAdditionalDetails: AdditionalDetailState = {
  devotee_category_id: null,
  devotee_type_id: null,
  volunteer_interest: null,
  travel_volunteer: null,
  volunteer_hours_available: 0,
  is_self_sponsored: null,
  volunteer_type: null,
  is_active: null,
};

const initialFamilyDetails: FamilyDetailState = {
  user_name: '',
  devotee_name: '',
  mobile: '',
  email: '',
  date_of_birth: null,
  role_name: '',
  first_devotee_id: 0,
  relationship_type_id: null,
  is_active: null,
};

const initialState: DevoteeRegistrationState = {
  devoteeId: 0,
  personalInformation: initialPersonalInformation,
  professionalDetails: initialProfessionalDetails,
  jatagamNativityDetails: initialJatagamNativityDetails,
  additionalDetails: initialAdditionalDetails,
  familyDetails: initialFamilyDetails,
};

const devoteeRegistrationSlice = createSlice({
  name: 'devoteeRegistration',
  initialState,
  reducers: {
    setDevoteeId: (state, action: PayloadAction<number>) => {
      state.devoteeId = action.payload;
    },
    updateSection: <K extends ObjectKeys<DevoteeRegistrationState>>(
      state: DevoteeRegistrationState,
      action: {
        payload: { key: K; values: Partial<DevoteeRegistrationState[K]> };
      }
    ) => {
      const { key, values } = action.payload;
      state[key] = { ...state[key], ...values };
    },
    resetSection: <K extends keyof DevoteeRegistrationState>(
      state: DevoteeRegistrationState,
      action: { payload: { key: K } }
    ) => {
      const { key } = action.payload;
      switch (key) {
        case 'personalInformation':
          state.personalInformation = initialPersonalInformation;
          break;
        case 'professionalDetails':
          state.professionalDetails = initialProfessionalDetails;
          break;
        case 'jatagamNativityDetails':
          state.jatagamNativityDetails = initialJatagamNativityDetails;
          break;
        case 'additionalDetails':
          state.additionalDetails = initialAdditionalDetails;
          break;
        case 'familyDetails':
          state.familyDetails = initialFamilyDetails;
          break;
        default:
          break;
      }
    },
    resetAll: () => initialState,
    hydrateAll: (
      state: DevoteeRegistrationState,
      action: { payload: Partial<DevoteeRegistrationState> }
    ) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  setDevoteeId,
  updateSection,
  resetSection,
  resetAll,
  hydrateAll,
} = devoteeRegistrationSlice.actions;

export const selectDevoteeRegistration = (state: {
  devoteeRegistration: DevoteeRegistrationState;
}) => state.devoteeRegistration;

export default devoteeRegistrationSlice.reducer;
