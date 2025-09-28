import { axiosInstance } from '../configs/axios-config';
import { API_END_POINTS } from '../utils/api-end-points';
import type {
  PersonalInformationRequestBody,
  ProfessionalDetailRequestBody,
  JatagamNativityDetailRequestBody,
  AdditionalDetailRequestBody,
  FamilyDetailRequestBody,
  FamilyDetailResponseBody,
  PersonalInformationResponseBody,
  ProfessionalDetailResponseBody,
  JatagamNativityDetailResponseBody,
  AdditionalDetailResponseBody,
} from '../types/devotee-registration.types';
import type { AxiosRequestConfig } from 'axios';

// Devotee list types
export interface DevoteeListItem extends Record<string, unknown> {
  id: number;
  devotee_name: string;
  date_of_birth: string;
  gender: string | null;
  mobile_number_1: string;
  mobile_number_2: string | null;
  email: string;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
  version: number;
  address: {
    id: number;
    devotee_id: number;
    address_line_1: string;
    address_line_2: string;
    address_line_3: string;
    city: string;
    state_id: number;
    pincode: string;
    address_type: string;
    is_primary: number;
    is_active: number;
    created_by: number;
    created_date: string;
    modified_by: number | null;
    modified_date: string | null;
  } | null;
}

export interface DevoteeListResponse {
  devotees: DevoteeListItem[];
  total_count: number;
}

export const getAllDevoteeCategory = async () => {
  const response = await axiosInstance.get(
    API_END_POINTS.DEVOTEE.GET_DEVOTEE_CATEGORY
  );
  return response.data.data;
};

export const getAllDevoteeTypes = async () => {
  const response = await axiosInstance.get(
    API_END_POINTS.DEVOTEE.GET_DEVOTEE_TYPE
  );
  return response.data.data;
};

export const createDevoteePersonalInformation = async (
  devoteeData: PersonalInformationRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.PERSONAL_DETAILS,
    devoteeData
  );
  return response.data.data[0];
};

export const createDevoteeProfessionalDetails = async (
  devoteeData: ProfessionalDetailRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.PROFESSIONAL_DETAILS,
    devoteeData
  );
  return response.data;
};

export const createDevoteeJatagamNativityDetails = async (
  devoteeData: JatagamNativityDetailRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.JATAGAM_NATIVITY_DETAILS,
    devoteeData
  );
  return response.data;
};

export const createDevoteeAdditionalDetails = async (
  devoteeData: AdditionalDetailRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.ADDITIONAL_DETAILS,
    devoteeData
  );
  return response.data;
};

export const createDevoteeFamilyDetails = async (
  devoteeData: FamilyDetailRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.FAMILY_DETAILS,
    devoteeData
  );
  return response.data;
};

export const getDevoteeDetails = async (
  devoteeId: number
): Promise<PersonalInformationResponseBody> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.GET_DEVOTEE_DETAILS}/${devoteeId}`
  );
  return response.data.data[0];
};

export const searchDevotees = async (
  searchTerm: string,
  options?: AxiosRequestConfig
) => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.SEARCH_DEVOTEES}`,
    { params: { input: searchTerm }, ...options }
  );
  return response.data.data;
};

export const updateDevoteePersonalInformation = async (
  devoteeId: number,
  devoteeData: PersonalInformationRequestBody
) => {
  const response = await axiosInstance.put(
    `${API_END_POINTS.DEVOTEE.GET_DEVOTEE_DETAILS}/${devoteeId}`,
    devoteeData
  );
  return response.data.data;
};

export const updateDevoteeProfessionalDetails = async (
  devoteeId: number,
  devoteeData: ProfessionalDetailRequestBody
) => {
  const response = await axiosInstance.put(
    `${API_END_POINTS.DEVOTEE.UPDATE_PROFESSIONAL_DETAILS}/${devoteeId}`,
    devoteeData
  );
  return response.data.data;
};

export const updateDevoteeAdditionalDetails = async (
  devoteeId: number,
  devoteeData: AdditionalDetailRequestBody
) => {
  const response = await axiosInstance.put(
    `${API_END_POINTS.DEVOTEE.UPDATE_ADDITIONAL_DETAILS}/${devoteeId}`,
    devoteeData
  );
  return response.data.data;
};

export const updateDevoteeJatagamNativityDetails = async (
  devoteeId: number,
  devoteeData: JatagamNativityDetailRequestBody
) => {
  const response = await axiosInstance.put(
    `${API_END_POINTS.DEVOTEE.UPDATE_JATAGAM_NATIVITY_DETAILS}/${devoteeId}`,
    devoteeData
  );
  return response.data.data;
};

// GET functions to fetch existing devotee data for all sections
export const getDevoteeProfessionalDetails = async (
  devoteeId: number
): Promise<ProfessionalDetailResponseBody> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.UPDATE_PROFESSIONAL_DETAILS}/${devoteeId}`
  );
  return response.data.data[0];
};

export const getDevoteeJatagamNativityDetails = async (
  devoteeId: number
): Promise<JatagamNativityDetailResponseBody> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.UPDATE_JATAGAM_NATIVITY_DETAILS}/${devoteeId}`
  );
  return response.data.data[0];
};

export const getDevoteeAdditionalDetails = async (
  devoteeId: number
): Promise<AdditionalDetailResponseBody> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.UPDATE_ADDITIONAL_DETAILS}/${devoteeId}`
  );
  return response.data.data[0];
};

export const getDevoteeFamilyDetails = async (
  devoteeId: number
): Promise<FamilyDetailResponseBody[]> => {
  const response = await axiosInstance.get(
    `${API_END_POINTS.DEVOTEE.REGISTER.FAMILY_DETAILS}/${devoteeId}`
  );
  return response.data.data;
};

export const addFamilyMember = async (
  familyMemberData: FamilyDetailRequestBody
) => {
  const response = await axiosInstance.post(
    API_END_POINTS.DEVOTEE.REGISTER.ADD_FAMILY_MEMBER,
    familyMemberData
  );
  return response.data.data;
};

// Get all devotees for listing
export const getAllDevotees = async (): Promise<DevoteeListResponse> => {
  const response = await axiosInstance.get(
    API_END_POINTS.DEVOTEE.GET_ALL_DEVOTEES
  );
  return response.data.data[0];
};
