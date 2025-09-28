import { useFormik } from 'formik';
import TextInput from '../../components/common/text-input/TextInput';
import DropdownField from '../../components/common/dropdown/Dropdown';
import DatePicker from '../../components/common/date-input/DatePicker';
import Button from '../../components/common/button/Button';
import RadioButton from '../../components/common/selectable-input/RadioButton';
import type {
  JatagamNativityDetailRequestBody,
  JatagamNativityDetailsProps,
  JatagamNativityDetailState,
} from '../../types/devotee-registration.types';
import {
  maritalStatusOptions,
  kuladeivamStatusOptions,
} from '../../constants/options';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { jatagamNativityDetailSchema } from '../../validators/devotee-registration-validator';
import { apiHandler } from '../../utils/api-handler';
import {
  createDevoteeJatagamNativityDetails,
  getDevoteeJatagamNativityDetails,
  updateDevoteeJatagamNativityDetails,
} from '../../services/devotee-registration';
import { useEffect, useState } from 'react';
import { DATE_FORMATS, DEFAULT_ACTIVE_STATUS } from '../../constants/types';
import { LoadingSpinner } from '../../components/common/loaders';
import { updateJatagamNativityDetails } from '../../utils/store-helper';
import { useSnackbar } from '../../hooks/useSnackbar';
import dayjs from 'dayjs';

const JatagamNativityDetails = ({
  onNextClick,
  isUpdateMode = false,
  disabled = false,
  devotee_id = null,
}: JatagamNativityDetailsProps) => {
  const initialValues = useSelector(
    (state: RootState) => state.devoteeRegistration.jatagamNativityDetails
  );

  const { devoteeId } = useSelector(
    (state: RootState) => state.devoteeRegistration
  );

  const [loading, setLoading] = useState<boolean>(false);

  const dispatch = useDispatch();
  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues,
    validationSchema: jatagamNativityDetailSchema,
    validateOnMount: false,
    enableReinitialize: true,
    onSubmit: async (values: JatagamNativityDetailState) => {
      updateJatagamNativityDetails(dispatch, values);

      if (isUpdateMode && !devotee_id) {
        showMessage('Devotee ID is required', 'error');
        return;
      }

      const dev_id = isUpdateMode ? devotee_id : devoteeId;

      const reqBody: JatagamNativityDetailRequestBody = {
        ...values,
        devotee_id: dev_id!,
        marital_status: values.marital_status!.value.toString(),
        marriage_date: values.marriage_date
          ? dayjs(values.marriage_date).format(DATE_FORMATS.YYYY_MM_DD)
          : '',
        kuladeivam_known: values.kuladeivam_known
          ? Number(values.kuladeivam_known.value)
          : 0,
        is_active: DEFAULT_ACTIVE_STATUS,
      };
      const success = await apiHandler(
        () =>
          isUpdateMode
            ? updateDevoteeJatagamNativityDetails(dev_id!, reqBody)
            : createDevoteeJatagamNativityDetails(reqBody),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      if (success) {
        if (isUpdateMode) {
          showMessage(
            'Jatakam & Nativity details updated successfully!',
            'success'
          );
        } else {
          showMessage(
            'Jatakam & Nativity details created successfully!',
            'success'
          );
        }
        onNextClick(3);
      }
    },
  });

  useEffect(() => {
    if (isUpdateMode && devotee_id) {
      const fetchDevoteeInformation = async () => {
        const devoteeInformation = await apiHandler(
          () => getDevoteeJatagamNativityDetails(devotee_id),
          {
            onLoadingChange: setLoading,
            onError: (error) => {
              showMessage(error, 'error');
            },
          }
        );
        formik.setValues({
          star: devoteeInformation.jatakam.star,
          lunar_month: devoteeInformation.jatakam.lunar_month,
          birth_year_tamil: devoteeInformation.jatakam.birth_year_tamil,
          gothram: devoteeInformation.jatakam.gothram,
          other_gothram: devoteeInformation.jatakam.other_gothram ?? '',
          marital_status:
            maritalStatusOptions.find(
              (status) =>
                status.value === devoteeInformation.jatakam.marital_status
            ) || null,
          marriage_date: dayjs(devoteeInformation.jatakam.marriage_date),
          father_native_place:
            devoteeInformation.nativity.father_native_place ?? '',
          mother_native_place:
            devoteeInformation.nativity.mother_native_place ?? '',
          kuladeivam_known:
            kuladeivamStatusOptions.find(
              (status) =>
                status.value === devoteeInformation.nativity.kuladeivam_known
            ) || null,
          kuladeivam_deity: devoteeInformation.nativity.kuladeivam_deity ?? '',
          kuladeivam_temple:
            devoteeInformation.nativity.kuladeivam_temple ?? '',
          is_active: devoteeInformation.nativity.is_active,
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
    <div className="w-full h-full overflow-y-auto no-scrollbar scroll-smooth">
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-stone-950 mb-6">
          Devotee Jatakam Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TextInput
            id="star"
            name="star"
            label="Star"
            placeholder="Enter your star"
            value={formik.values.star}
            onChange={formik.handleChange}
            error={
              formik.errors.star && formik.touched.star
                ? formik.errors.star
                : null
            }
            disabled={disabled}
          />

          <TextInput
            id="lunar_month"
            name="lunar_month"
            label="Lunar Month"
            placeholder="Enter lunar month"
            value={formik.values.lunar_month}
            onChange={formik.handleChange}
            error={
              formik.errors.lunar_month && formik.touched.lunar_month
                ? formik.errors.lunar_month
                : null
            }
            disabled={disabled}
          />

          <TextInput
            id="birth_year_tamil"
            name="birth_year_tamil"
            label="Year Born (Tamil Year)"
            placeholder="Enter tamil year"
            value={formik.values.birth_year_tamil}
            onChange={formik.handleChange}
            error={
              formik.errors.birth_year_tamil && formik.touched.birth_year_tamil
                ? formik.errors.birth_year_tamil
                : null
            }
            disabled={disabled}
          />

          <TextInput
            id="gothram"
            name="gothram"
            label="Gothram"
            placeholder="Enter your gothram"
            value={formik.values.gothram}
            onChange={formik.handleChange}
            error={
              formik.errors.gothram && formik.touched.gothram
                ? formik.errors.gothram
                : null
            }
            disabled={disabled}
          />

          <TextInput
            id="other_gothram"
            name="other_gothram"
            label="Other Gothram"
            placeholder="Enter other gothram"
            value={formik.values.other_gothram}
            onChange={formik.handleChange}
            error={
              formik.errors.other_gothram && formik.touched.other_gothram
                ? formik.errors.other_gothram
                : null
            }
            disabled={disabled}
          />

          <DropdownField
            label="Marital Status"
            placeholder="Select marital status"
            value={formik.values.marital_status}
            onChange={(value) => formik.setFieldValue('marital_status', value)}
            options={maritalStatusOptions}
            isDisabled={disabled}
          />
          {formik.touched.marital_status && formik.errors.marital_status && (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.marital_status}
            </div>
          )}

          <DatePicker
            label="Marriage Date"
            value={
              formik.values.marriage_date
                ? dayjs(formik.values.marriage_date)
                : null
            }
            onChange={(value) => formik.setFieldValue('marriage_date', value)}
            disabled={disabled || formik.values.marital_status?.value !== 'M'}
          />
          {formik.touched.marriage_date && formik.errors.marriage_date && (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.marriage_date}
            </div>
          )}
        </div>
      </div>

      {/* Devotee Nativity Details Section */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-stone-950 mb-6">
          Devotee Nativity Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TextInput
            label="Father Native Town/Village"
            placeholder="Enter father's native town/village"
            value={formik.values.father_native_place}
            onChange={(e) =>
              formik.setFieldValue('father_native_place', e.target.value)
            }
            error={
              formik.errors.father_native_place &&
              formik.touched.father_native_place
                ? formik.errors.father_native_place
                : null
            }
            disabled={disabled}
          />

          <TextInput
            label="Mother Native Town/Village"
            placeholder="Enter mother's native town/village"
            value={formik.values.mother_native_place}
            onChange={(e) =>
              formik.setFieldValue('mother_native_place', e.target.value)
            }
            error={
              formik.errors.mother_native_place &&
              formik.touched.mother_native_place
                ? formik.errors.mother_native_place
                : null
            }
            disabled={disabled}
          />

          <RadioButton
            label="Kuladeivam"
            name="kuladeivam_known"
            value={formik.values.kuladeivam_known}
            options={kuladeivamStatusOptions}
            onChange={(_, option) =>
              formik.setFieldValue('kuladeivam_known', option)
            }
            error={
              formik.touched.kuladeivam_known && formik.errors.kuladeivam_known
                ? formik.errors.kuladeivam_known
                : undefined
            }
            disabled={disabled}
          />

          <TextInput
            id="kuladeivamDeity"
            name="kuladeivam_deity"
            label="Kuladeivam Deity"
            placeholder="Enter kuladeivam deity"
            value={formik.values.kuladeivam_deity}
            onChange={formik.handleChange}
            error={
              formik.errors.kuladeivam_deity && formik.touched.kuladeivam_deity
                ? formik.errors.kuladeivam_deity
                : null
            }
            disabled={disabled}
          />

          <TextInput
            id="kuladeivamTemple"
            name="kuladeivam_temple"
            label="Kuladeivam Temple"
            placeholder="Enter kuladeivam temple"
            value={formik.values.kuladeivam_temple}
            onChange={formik.handleChange}
            error={
              formik.errors.kuladeivam_temple &&
              formik.touched.kuladeivam_temple
                ? formik.errors.kuladeivam_temple
                : null
            }
            disabled={disabled}
          />
        </div>

        {!disabled && (
          <div className="flex justify-end mt-8">
            <Button variant="primary" onClick={() => formik.handleSubmit()}>
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JatagamNativityDetails;
