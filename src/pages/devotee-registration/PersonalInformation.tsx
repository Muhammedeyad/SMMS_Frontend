import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import TextInput from '../../components/common/text-input/TextInput';
import DropdownField from '../../components/common/dropdown/Dropdown';
import DatePicker from '../../components/common/date-input/DatePicker';
import { personalInformationSchema } from '../../validators/devotee-registration-validator';
import Button from '../../components/common/button/Button';
import TextAreaInput from '../../components/common/text-input/TextareaInput';
import MobileNumberInput from '../../components/common/text-input/MobileNumberInput';
import { genderOptions } from '../../constants/options';
import type {
  PersonalInformationState,
  PersonalInformationProps,
} from '../../types/devotee-registration.types';
import React, { useEffect, useState } from 'react';
import { apiHandler } from '../../utils/api-handler';
import {
  createDevoteePersonalInformation,
  getDevoteeDetails,
  updateDevoteePersonalInformation,
} from '../../services/devotee-registration';
import LoadingSpinner from '../../components/common/loaders/LoadingSpinner';
import { VALIDATION_ERROR_MESSAGES } from '../../constants/validation-constants';
import type { OptionBase } from '../../types/common.types';
import { getAllStates } from '../../services/common-services';
import { DATE_FORMATS } from '../../constants/types';
import type { RootState } from '../../store/store';
import { updatePersonalInformation } from '../../utils/store-helper';
import { setDevoteeId } from '../../store/slices/devotee-registration-slice';
import { useSnackbar } from '../../hooks/useSnackbar';
import dayjs from 'dayjs';

const PersonalInformation: React.FC<PersonalInformationProps> = ({
  devoteeId,
  isUpdateMode,
  isCreateMode,
  onNextClick,
}) => {
  const initialValues = useSelector(
    (state: RootState) => state.devoteeRegistration.personalInformation
  );

  const [statesList, setStatesList] = useState<OptionBase[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const dispatch = useDispatch();
  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues,
    validationSchema: personalInformationSchema,
    validateOnMount: false,
    enableReinitialize: true,
    onSubmit: async (values: PersonalInformationState) => {
      if (!values.state || !values.gender || !values.date_of_birth) {
        showMessage(VALIDATION_ERROR_MESSAGES.MISSING_REQUIRED_FIELDS, 'error');
        return;
      }
      updatePersonalInformation(dispatch, values);
      const body = {
        ...values,
        email: values.email.trim(),
        state_id: values.state!.value,
        gender: values.gender!.value,
        date_of_birth: dayjs(values.date_of_birth).format(
          DATE_FORMATS.YYYY_MM_DD
        ),
      };

      const success = await apiHandler(
        () =>
          isUpdateMode && !isCreateMode
            ? updateDevoteePersonalInformation(devoteeId!, body)
            : createDevoteePersonalInformation(body),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      if (success) {
        if (isUpdateMode && !isCreateMode) {
          showMessage('Devotee information updated successfully!', 'success');
        } else {
          dispatch(setDevoteeId(success.devotee_id));
        }
        onNextClick(1);
      }
    },
  });

  // const handleNextClick = () => {
  //   onNextClick(1);
  // };

  useEffect(() => {
    const fetchInitialData = async () => {
      const states = await apiHandler(() => getAllStates(), {
        onLoadingChange: setLoading,
        onError: (error) => {
          showMessage(error, 'error');
        },
      });
      const stateOptions = states.map((state: OptionBase) => ({
        label: state.state_name,
        value: state.id,
      }));
      setStatesList(stateOptions);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (devoteeId && isUpdateMode) {
      const fetchDevoteeInformation = async () => {
        const devoteeInformation = await apiHandler(
          () => getDevoteeDetails(devoteeId!),
          {
            onLoadingChange: setLoading,
            onError: (error) => {
              showMessage(error, 'error');
            },
          }
        );
        formik.setValues({
          devotee_name: devoteeInformation.devotee_name,
          email: devoteeInformation.email.trim(),
          mobile_number_1: devoteeInformation.mobile_number_1,
          mobile_number_2: devoteeInformation.mobile_number_2 ?? '',
          date_of_birth: dayjs(devoteeInformation.date_of_birth),
          gender:
            genderOptions.find(
              (gender) => gender.value === devoteeInformation.gender
            ) || null,
          address_line_1: devoteeInformation.address?.address_line_1 ?? '',
          address_line_2: devoteeInformation.address?.address_line_2 ?? '',
          address_line_3: devoteeInformation.address?.address_line_3 ?? '',
          city: devoteeInformation.address?.city ?? '',
          state: {
            value: devoteeInformation.address?.state_id.toString() ?? '',
            label: devoteeInformation.address?.state_name ?? '',
          },
          pincode: devoteeInformation.address?.pincode ?? '',
          is_active: devoteeInformation.is_active,
        });
      };
      fetchDevoteeInformation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devoteeId]);

  if (loading) {
    return <LoadingSpinner />;
  }

  // need to move this error message as a popup

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <div className="p-4 md:p-8 h-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TextInput
            id="devotee_name"
            name="devotee_name"
            label="Devotee Name"
            placeholder="Enter the devotee name"
            value={formik.values.devotee_name}
            required={true}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.errors.devotee_name && formik.touched.devotee_name
                ? formik.errors.devotee_name
                : null
            }
          />

          <TextInput
            id="email"
            name="email"
            label="Email Address"
            placeholder="Enter the devotee email"
            value={formik.values.email ?? ''}
            type="email"
            required={true}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.errors.email && formik.touched.email
                ? formik.errors.email
                : null
            }
          />
          <DatePicker
            label="DOB"
            value={
              formik.values.date_of_birth
                ? dayjs(formik.values.date_of_birth)
                : null
            }
            onChange={(value) => formik.setFieldValue('date_of_birth', value)}
            required={true}
            error={
              formik.errors.date_of_birth && formik.touched.date_of_birth
                ? formik.errors.date_of_birth
                : null
            }
          />

          <DropdownField
            label="Gender"
            placeholder="Select your gender"
            value={formik.values.gender}
            onChange={(value) => formik.setFieldValue('gender', value)}
            options={genderOptions}
            error={
              formik.errors.gender && formik.touched.gender
                ? formik.errors.gender
                : null
            }
            required={true}
          />

          <MobileNumberInput
            label="Mobile Number 01"
            placeholder="Enter your primary no"
            value={formik.values.mobile_number_1}
            required={true}
            onChange={(e) =>
              formik.setFieldValue('mobile_number_1', e.target.value)
            }
            error={
              formik.errors.mobile_number_1 && formik.touched.mobile_number_1
                ? formik.errors.mobile_number_1
                : null
            }
          />

          <MobileNumberInput
            label="Mobile Number 02"
            placeholder="Enter your secondary no"
            value={formik.values.mobile_number_2}
            onChange={(e) =>
              formik.setFieldValue('mobile_number_2', e.target.value)
            }
            error={
              formik.errors.mobile_number_2 && formik.touched.mobile_number_2
                ? formik.errors.mobile_number_2
                : null
            }
          />

          <TextAreaInput
            label="Address Line 1"
            placeholder="Enter your address line 1"
            value={formik.values.address_line_1}
            required={true}
            onChange={(e) =>
              formik.setFieldValue('address_line_1', e.target.value)
            }
            error={
              formik.errors.address_line_1 && formik.touched.address_line_1
                ? formik.errors.address_line_1
                : null
            }
          />

          <TextAreaInput
            label="Address Line 2"
            placeholder="Enter your address line 2"
            value={formik.values.address_line_2}
            onChange={(e) =>
              formik.setFieldValue('address_line_2', e.target.value)
            }
            error={
              formik.errors.address_line_2 && formik.touched.address_line_2
                ? formik.errors.address_line_2
                : null
            }
          />

          <TextAreaInput
            label="Address Line 3"
            placeholder="Enter your address line 3"
            value={formik.values.address_line_3}
            onChange={(e) =>
              formik.setFieldValue('address_line_3', e.target.value)
            }
            error={
              formik.errors.address_line_3 && formik.touched.address_line_3
                ? formik.errors.address_line_3
                : null
            }
          />

          <DropdownField
            label="State"
            placeholder="Select your state"
            value={formik.values.state}
            onChange={(value) => formik.setFieldValue('state', value)}
            options={statesList}
            error={
              formik.errors.state && formik.touched.state
                ? formik.errors.state
                : null
            }
            required={true}
          />

          <TextInput
            label="City"
            placeholder="Enter your city"
            value={formik.values.city}
            required={true}
            onChange={(e) => formik.setFieldValue('city', e.target.value)}
            error={
              formik.errors.city && formik.touched.city
                ? formik.errors.city
                : null
            }
          />

          <TextInput
            label="PIN/ZIP Code"
            placeholder="Enter your zip"
            value={formik.values.pincode}
            required={true}
            onChange={(e) => formik.setFieldValue('pincode', e.target.value)}
            error={
              formik.errors.pincode && formik.touched.pincode
                ? formik.errors.pincode
                : null
            }
          />
        </div>

        <div className="flex justify-end space-x-4 px-4 py-8 mt-4">
          {/* <Button variant="secondary" onClick={handleNextClick}>
            Next
          </Button> */}
          <Button
            disabled={formik.isSubmitting}
            variant="primary"
            onClick={() => formik.handleSubmit()}
          >
            {formik.isSubmitting ? (
              <LoadingSpinner />
            ) : devoteeId ? (
              'Update'
            ) : (
              'Register'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PersonalInformation;
