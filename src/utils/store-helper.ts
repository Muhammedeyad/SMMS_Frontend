import type { DevoteeRegistrationState } from '../types/store.types';
import { updateSection } from '../store/slices/devotee-registration-slice';
import type { AppDispatch } from '../store/store';
import type { ObjectKeys } from '../types/devotee-registration.types';

/**
 * Type-safe helper for updating a single section in the registration state.
 */
export function updateRegistrationSection<
  K extends ObjectKeys<DevoteeRegistrationState>,
>(dispatch: AppDispatch, key: K, values: Partial<DevoteeRegistrationState[K]>) {
  dispatch(updateSection({ key, values }));
}

export const updatePersonalInformation = (
  dispatch: AppDispatch,
  values: Partial<DevoteeRegistrationState['personalInformation']>
) => updateRegistrationSection(dispatch, 'personalInformation', values);

export const updateProfessionalDetails = (
  dispatch: AppDispatch,
  values: Partial<DevoteeRegistrationState['professionalDetails']>
) => updateRegistrationSection(dispatch, 'professionalDetails', values);

export const updateJatagamNativityDetails = (
  dispatch: AppDispatch,
  values: Partial<DevoteeRegistrationState['jatagamNativityDetails']>
) => updateRegistrationSection(dispatch, 'jatagamNativityDetails', values);

export const updateAdditionalDetails = (
  dispatch: AppDispatch,
  values: Partial<DevoteeRegistrationState['additionalDetails']>
) => updateRegistrationSection(dispatch, 'additionalDetails', values);

export const updateFamilyDetails = (
  dispatch: AppDispatch,
  values: Partial<DevoteeRegistrationState['familyDetails']>
) => updateRegistrationSection(dispatch, 'familyDetails', values);
