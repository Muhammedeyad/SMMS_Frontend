import { useFormik } from 'formik';
import DropdownField from '../../components/common/dropdown/Dropdown';
import Button from '../../components/common/button/Button';
import RadioButton from '../../components/common/selectable-input/RadioButton';
import type {
  AdditionalDetailRequestBody,
  AdditionalDetailState,
  AdditionalDetailsProps,
} from '../../types/devotee-registration.types';
import {
  statusOptions,
  VOLUNTEER_TYPE,
  yesNoOptions,
} from '../../constants/options';
import type { RootState } from '../../store/store';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingSpinner } from '../../components/common/loaders';
import { apiHandler } from '../../utils/api-handler';
import {
  createDevoteeAdditionalDetails,
  updateDevoteeAdditionalDetails,
  getAllDevoteeCategory,
  getAllDevoteeTypes,
  getDevoteeAdditionalDetails,
} from '../../services/devotee-registration';
import { updateAdditionalDetails } from '../../utils/store-helper';
import { additionalDetailSchema } from '../../validators/devotee-registration-validator';
import type { OptionBase } from '../../types/common.types';
import TextInput from '../../components/common/text-input/TextInput';
import { useSnackbar } from '../../hooks/useSnackbar';

const AdditionalDetails = ({
  onNextClick,
  isUpdateMode = false,
  disabled = false,
  devotee_id = null,
}: AdditionalDetailsProps) => {
  const initialValues = useSelector(
    (state: RootState) => state.devoteeRegistration.additionalDetails
  );

  const { devoteeId } = useSelector(
    (state: RootState) => state.devoteeRegistration
  );

  const [loading, setLoading] = useState<boolean>(false);
  const [devoteeTypesList, setDevoteeTypesList] = useState<OptionBase[]>([]);
  const [devoteeCategoryList, setDevoteeCategoryList] = useState<OptionBase[]>(
    []
  );

  const dispatch = useDispatch();
  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues,
    validationSchema: additionalDetailSchema,
    validateOnMount: false,
    enableReinitialize: true,
    onSubmit: async (values: AdditionalDetailState) => {
      updateAdditionalDetails(dispatch, values);

      if (isUpdateMode && !devotee_id) {
        showMessage('Devotee ID is required', 'error');
        return;
      }

      const dev_id = isUpdateMode ? devotee_id : devoteeId;

      const reqBody: AdditionalDetailRequestBody = {
        ...values,
        devotee_id: dev_id!,
        devotee_type_id: Number(values.devotee_type_id!.value),
        devotee_category_id: Number(values.devotee_category_id!.value),
        is_active: Number(values.is_active!.value),
        volunteer_type: values.volunteer_type?.value.toString() ?? '',
        volunteer_interest: Number(values.volunteer_interest!.value),
        travel_volunteer: Number(values.travel_volunteer!.value),
        is_self_sponsored: Number(values.is_self_sponsored!.value),
      };
      const success = await apiHandler(
        () =>
          isUpdateMode
            ? updateDevoteeAdditionalDetails(dev_id!, reqBody)
            : createDevoteeAdditionalDetails(reqBody),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      if (success) {
        if (isUpdateMode) {
          showMessage('Additional details updated successfully!', 'success');
        } else {
          showMessage('Additional details created successfully!', 'success');
        }
        onNextClick(4);
      }
    },
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      const [devoteeTypes, devoteeCategories] = await apiHandler(
        () => Promise.all([getAllDevoteeTypes(), getAllDevoteeCategory()]),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      const devoteeTypeOptions = devoteeTypes.map(
        (devoteeType: OptionBase) => ({
          label: devoteeType.type_name,
          value: devoteeType.id,
        })
      );
      setDevoteeTypesList(devoteeTypeOptions);

      const devoteeCategoryOptions = devoteeCategories.map(
        (devoteeCategory: OptionBase) => ({
          label: devoteeCategory.category_name,
          value: devoteeCategory.id,
        })
      );
      setDevoteeCategoryList(devoteeCategoryOptions);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isUpdateMode && devotee_id) {
      const fetchDevoteeInformation = async () => {
        const devoteeInformation = await apiHandler(
          () => getDevoteeAdditionalDetails(devotee_id),
          {
            onLoadingChange: setLoading,
            onError: (error) => {
              showMessage(error, 'error');
            },
          }
        );
        if (!devoteeInformation) return;
        formik.setValues({
          devotee_category_id: {
            value: devoteeInformation.devotee_category_id,
            label: devoteeInformation.devotee_category_name,
          },
          devotee_type_id: {
            value: devoteeInformation.devotee_type_id,
            label: devoteeInformation.devotee_type_name,
          },
          volunteer_interest:
            yesNoOptions.find(
              (option) => option.value === devoteeInformation.volunteer_interest
            ) ?? null,
          travel_volunteer:
            yesNoOptions.find(
              (option) => option.value === devoteeInformation.travel_volunteer
            ) ?? null,
          volunteer_hours_available:
            devoteeInformation.volunteer_hours_available,
          is_self_sponsored:
            yesNoOptions.find(
              (option) => option.value === devoteeInformation.is_self_sponsored
            ) ?? null,
          volunteer_type: {
            value: devoteeInformation.volunteer_type,
            label: devoteeInformation.volunteer_type,
          },
          is_active:
            statusOptions.find(
              (option) => option.value === devoteeInformation.is_active
            ) ?? null,
        });
      };
      fetchDevoteeInformation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devotee_id, isUpdateMode]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-stone-950 mb-6">
          Useful Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <DropdownField
            label="Devotee Category"
            placeholder="Select devotee category"
            value={formik.values.devotee_category_id}
            onChange={(value) =>
              formik.setFieldValue('devotee_category_id', value)
            }
            options={devoteeCategoryList}
            error={
              formik.touched.devotee_category_id &&
              formik.errors.devotee_category_id
                ? formik.errors.devotee_category_id
                : undefined
            }
            isDisabled={disabled}
          />

          <DropdownField
            label="Devotee Type"
            placeholder="Select devotee type"
            value={formik.values.devotee_type_id}
            onChange={(value) => formik.setFieldValue('devotee_type_id', value)}
            options={devoteeTypesList}
            error={
              formik.touched.devotee_type_id && formik.errors.devotee_type_id
                ? formik.errors.devotee_type_id
                : undefined
            }
            isDisabled={disabled}
          />

          <RadioButton
            label="Volunteer Interest"
            name="volunteerInterest"
            value={formik.values.volunteer_interest}
            options={yesNoOptions}
            onChange={(_, option) =>
              formik.setFieldValue('volunteer_interest', option)
            }
            error={
              formik.touched.volunteer_interest &&
              formik.errors.volunteer_interest
                ? formik.errors.volunteer_interest
                : undefined
            }
            disabled={disabled}
          />

          <RadioButton
            label="Can travel to volunteer?"
            name="travel_volunteer"
            value={formik.values.travel_volunteer}
            options={yesNoOptions}
            onChange={(_, option) =>
              formik.setFieldValue('travel_volunteer', option)
            }
            error={
              formik.touched.travel_volunteer && formik.errors.travel_volunteer
                ? formik.errors.travel_volunteer
                : undefined
            }
            disabled={disabled}
          />

          <TextInput
            placeholder="Enter # of hours"
            label="# of hours"
            name="volunteer_hours_available"
            value={formik.values.volunteer_hours_available}
            onChange={formik.handleChange}
            error={
              formik.touched.volunteer_hours_available &&
              formik.errors.volunteer_hours_available
                ? formik.errors.volunteer_hours_available
                : undefined
            }
            disabled={disabled}
          />

          <RadioButton
            label="Self-sponsored"
            name="selfSponsored"
            value={formik.values.is_self_sponsored}
            options={yesNoOptions}
            onChange={(_, option) =>
              formik.setFieldValue('is_self_sponsored', option)
            }
            error={
              formik.touched.is_self_sponsored &&
              formik.errors.is_self_sponsored
                ? formik.errors.is_self_sponsored
                : undefined
            }
            disabled={disabled}
          />

          <RadioButton
            label="Physical or Material"
            name="physicalOrMaterial"
            value={formik.values.volunteer_type}
            options={VOLUNTEER_TYPE}
            onChange={(_, option) =>
              formik.setFieldValue('volunteer_type', option)
            }
            error={
              formik.touched.volunteer_type && formik.errors.volunteer_type
                ? formik.errors.volunteer_type
                : undefined
            }
            disabled={false}
          />

          <DropdownField
            label="Status maintained"
            placeholder="Select status"
            value={formik.values.is_active}
            onChange={(value) => formik.setFieldValue('is_active', value)}
            options={statusOptions}
            error={
              formik.touched.is_active && formik.errors.is_active
                ? formik.errors.is_active
                : undefined
            }
            isDisabled={disabled}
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
  );
};

export default AdditionalDetails;
