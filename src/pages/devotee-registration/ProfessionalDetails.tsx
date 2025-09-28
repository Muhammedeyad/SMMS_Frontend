import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import DropdownField from '../../components/common/dropdown/Dropdown';
import TextInput from '../../components/common/text-input/TextInput';
import Button from '../../components/common/button/Button';
import {
  type ProfessionalDetailRequestBody,
  type ProfessionalDetailsProps,
  type ProfessionalDetailState,
} from '../../types/devotee-registration.types';
import type { OptionBase } from '../../types/common.types';
import { getAllOccupations } from '../../services/common-services';
import { apiHandler } from '../../utils/api-handler';
import { LoadingSpinner } from '../../components/common/loaders';
import {
  createDevoteeProfessionalDetails,
  getDevoteeProfessionalDetails,
  updateDevoteeProfessionalDetails,
} from '../../services/devotee-registration';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfessionalDetails } from '../../utils/store-helper';
import type { RootState } from '../../store/store';
import { professionalDetailSchema } from '../../validators/devotee-registration-validator';
import { DEFAULT_ACTIVE_STATUS } from '../../constants/types';
import { useSnackbar } from '../../hooks/useSnackbar';

const ProfessionalDetails: React.FC<ProfessionalDetailsProps> = ({
  onNextClick,
  isUpdateMode,
  disabled = false,
  devotee_id = null,
}) => {
  const initialValues = useSelector(
    (state: RootState) => state.devoteeRegistration.professionalDetails
  );

  const { devoteeId } = useSelector(
    (state: RootState) => state.devoteeRegistration
  );

  const [occupationsList, setOccupationsList] = useState<OptionBase[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const dispatch = useDispatch();
  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues,
    validationSchema: professionalDetailSchema,
    validateOnMount: false,
    enableReinitialize: true,
    onSubmit: async (values: ProfessionalDetailState) => {
      updateProfessionalDetails(dispatch, values);

      if (isUpdateMode && !devotee_id) {
        showMessage('Devotee ID is required', 'error');
        return;
      }

      const dev_id = isUpdateMode ? devotee_id : devoteeId;

      const reqBody: ProfessionalDetailRequestBody = {
        ...values,
        devotee_id: dev_id!,
        is_active: DEFAULT_ACTIVE_STATUS,
        occupation_id: values.occupation!.value.toString(),
      };

      const success = await apiHandler(
        () =>
          isUpdateMode
            ? updateDevoteeProfessionalDetails(devotee_id!, reqBody)
            : createDevoteeProfessionalDetails(reqBody),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      if (success) {
        if (isUpdateMode) {
          showMessage('Professional details updated successfully!', 'success');
        } else {
          showMessage('Professional details created successfully!', 'success');
        }
        onNextClick(2);
      }
    },
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      const occupations = await apiHandler(() => getAllOccupations(), {
        onLoadingChange: setLoading,
        onError: (error) => {
          showMessage(error, 'error');
        },
      });
      const occupationOptions = occupations.map((occupation: OptionBase) => ({
        label: occupation.occupation_name,
        value: occupation.id,
      }));
      setOccupationsList(occupationOptions);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isUpdateMode && devotee_id) {
      const fetchDevoteeInformation = async () => {
        const devoteeInformation = await apiHandler(
          () => getDevoteeProfessionalDetails(devotee_id),
          {
            onLoadingChange: setLoading,
            onError: (error) => {
              showMessage(error, 'error');
            },
          }
        );
        if (!devoteeInformation) return;
        formik.setValues({
          occupation: {
            value: devoteeInformation.occupation_id,
            label: devoteeInformation.occupation_name,
          },
          company: devoteeInformation.company,
          company_city: devoteeInformation.company_city ?? '',
          education: devoteeInformation.education,
          designation: devoteeInformation.designation,
        });
      };
      fetchDevoteeInformation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdateMode, devotee_id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <div className="mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Professional Details
        </h2>

        <div className="pt-2">
          <div className="grid grid-cols md:grid-cols-2 gap-6">
            <DropdownField
              label="Occupation"
              options={occupationsList}
              value={formik.values.occupation}
              onChange={(value) => formik.setFieldValue('occupation', value)}
              placeholder="Select your occupation"
              isDisabled={disabled}
            />

            <TextInput
              label="Company"
              value={formik.values.company}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                formik.setFieldValue('company', e.target.value)
              }
              placeholder="Enter your company"
              disabled={disabled}
            />

            <TextInput
              label="City"
              value={formik.values.company_city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                formik.setFieldValue('company_city', e.target.value)
              }
              placeholder="Enter your city"
              disabled={disabled}
            />

            <TextInput
              label="Education"
              value={formik.values.education}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                formik.setFieldValue('education', e.target.value)
              }
              placeholder="Enter your education"
              disabled={disabled}
            />

            <TextInput
              label="Designation"
              value={formik.values.designation}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                formik.setFieldValue('designation', e.target.value)
              }
              placeholder="Enter your designation"
              disabled={disabled}
            />
          </div>

          {!disabled && (
            <div className="flex justify-end space-x-4 pt-8 mt-8">
              <Button variant="primary" onClick={() => formik.handleSubmit()}>
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDetails;
