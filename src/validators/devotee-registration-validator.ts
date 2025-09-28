import * as Yup from 'yup';

export const personalInformationSchema = Yup.object({
  devotee_name: Yup.string()
    .required('Devotee name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  mobile_number_1: Yup.string()
    .required('Primary number is required')
    .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format'),
  date_of_birth: Yup.mixed().required('Date of birth is required'),
  gender: Yup.mixed().required('Gender is required'),
  address_line_1: Yup.string()
    .required('Address line 1 is required')
    .min(5, 'Address must be at least 5 characters'),
  city: Yup.string()
    .required('City is required')
    .min(2, 'City must be at least 2 characters'),
  state: Yup.mixed().required('State is required'),
  pincode: Yup.string()
    .required('PIN/ZIP code is required')
    .matches(/^\d{6}$/, 'Invalid PIN code. Enter 6 digits'),
});

export const jatagamNativityDetailSchema = Yup.object({
  star: Yup.string(),
  lunarMonth: Yup.string(),
  tamilYear: Yup.string(),
  gothram: Yup.string(),
  otherGothram: Yup.string(),
  maritalStatus: Yup.mixed().nullable(),
  marriageDate: Yup.mixed().nullable(),
  fatherNativeTown: Yup.string(),
  motherNativeTown: Yup.string(),
  kuladeivamStatus: Yup.string(),
  kuladeivamDeity: Yup.string(),
  kuladeivamTemple: Yup.string(),
});

export const professionalDetailSchema = Yup.object({
  occupation: Yup.mixed().nullable(),
  company: Yup.string(),
  company_city: Yup.string(),
  education: Yup.string(),
  designation: Yup.string(),
});

export const additionalDetailSchema = Yup.object({
  devotee_type_id: Yup.mixed().nullable(),
  volunteer_interest: Yup.mixed().nullable(),
  travel_volunteer: Yup.mixed().nullable(),
  volunteer_hours_available: Yup.string(),
  is_self_sponsored: Yup.mixed().nullable(),
  volunteer_type: Yup.mixed().nullable(),
  is_active: Yup.mixed().nullable(),
});

export const familyDetailsSchema = Yup.object({
  devotee_name: Yup.string()
    .required('Devotee name is required')
    .min(2, 'Name must be at least 2 characters'),
  mobile: Yup.string()
    .required('Devotee mobile is required')
    .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format'),
  date_of_birth: Yup.mixed().required('Date of birth is required').nullable(),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  relationship_type_id: Yup.mixed().required('Relationship type is required'),
  is_active: Yup.mixed().required('Status is required'),
});
