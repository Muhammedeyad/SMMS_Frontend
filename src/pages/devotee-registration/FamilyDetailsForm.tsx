import type { GridColDef } from '@mui/x-data-grid';
import DataGridTable from '../../components/data-grid/DataGridTable';
import Button from '../../components/common/button/Button';
import { GoPlusCircle } from 'react-icons/go';
import { useEffect, useState } from 'react';
import Modal from '../../components/common/modal/Modal';
import DropdownField from '../../components/common/dropdown/Dropdown';
import type { OptionBase } from '../../types/common.types';
import TextInput from '../../components/common/text-input/TextInput';
import { statusOptions } from '../../constants/options';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import type {
  FamilyDetailRequestBody,
  FamilyDetailResponseBody,
  FamilyDetailsFormProps,
  FamilyDetailState,
} from '../../types/devotee-registration.types';
import { useFormik } from 'formik';
import { familyDetailsSchema } from '../../validators/devotee-registration-validator';
import MobileNumberInput from '../../components/common/text-input/MobileNumberInput';
import DatePicker from '../../components/common/date-input/DatePicker';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { updateFamilyDetails } from '../../utils/store-helper';
import { apiHandler } from '../../utils/api-handler';
import {
  addFamilyMember,
  getDevoteeFamilyDetails,
} from '../../services/devotee-registration';
import { LoadingSpinner } from '../../components/common/loaders';
import { getAllRelations } from '../../services/common-services';
import { useSnackbar } from '../../hooks/useSnackbar';
import dayjs from 'dayjs';
import { DATE_FORMATS } from '../../constants/types';
import { useNavigate } from 'react-router-dom';
import { pathname } from '../../constants/common-constants';
import { resetAll } from '../../store/slices/devotee-registration-slice';

const FamilyDetailsForm: React.FC<FamilyDetailsFormProps> = ({
  isUpdateMode = false,
  disabled = false,
  devotee_id = null,
}) => {
  const [open, setOpen] = useState(false);
  const [relationList, setRelationList] = useState<OptionBase[]>([]);
  const [familyList, setFamilyList] = useState<FamilyDetailResponseBody[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const initialValues = useSelector(
    (state: RootState) => state.devoteeRegistration.familyDetails
  );

  const { devoteeId } = useSelector(
    (state: RootState) => state.devoteeRegistration
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues,
    validationSchema: familyDetailsSchema,
    validateOnMount: true,
    validateOnChange: true,
    validateOnBlur: true,
    enableReinitialize: true,
    onSubmit: async (values: FamilyDetailState) => {
      updateFamilyDetails(dispatch, values);

      if (isUpdateMode && !devotee_id) {
        showMessage('Devotee ID is required', 'error');
        return;
      }
      const dev_id = isUpdateMode ? devotee_id : devoteeId;

      const reqBody: FamilyDetailRequestBody = {
        ...values,
        user_name: values.devotee_name,
        relationship_type_id: Number(values.relationship_type_id!.value),
        is_active: Number(values.is_active!.value),
        date_of_birth: dayjs(values.date_of_birth).format(
          DATE_FORMATS.YYYY_MM_DD
        ),
        first_devotee_id: dev_id!,
      };

      const success = await apiHandler(() => addFamilyMember(reqBody), {
        onLoadingChange: setLoading,
        onError: (error) => {
          showMessage(error, 'error');
        },
      });

      if (success) {
        showMessage('Family member added successfully!', 'success');
        setOpen(false);
        fetchFamilyDetails();
        formik.resetForm();
      }
    },
  });

  const columns: GridColDef[] = [
    {
      field: 'devotee_name',
      headerName: 'Devotee Name',
      flex: 1,
      minWidth: 120,
    },
    {
      field: 'mobile1',
      headerName: 'Mobile',
      flex: 1,
      minWidth: 120,
    },
    {
      field: 'relation_type',
      headerName: 'Relationship Type',
      flex: 1,
      minWidth: 140,
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'dob',
      headerName: 'Date of Birth',
      flex: 1,
      minWidth: 120,
      renderCell: (params) => {
        return dayjs(params.value).format(DATE_FORMATS.DD_MM_YYYY);
      },
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      minWidth: 80,
      renderCell: (params) => {
        return (
          <span
            className={`${params.row.status === 1 ? 'text-green-500' : 'text-red-500'}`}
          >
            {params.row.status ? 'Active' : 'Inactive'}
          </span>
        );
      },
    },
  ];

  const clickHandler = () => {
    dispatch(resetAll());
    navigate(pathname.AUTH.LOGIN);
  };

  const fetchFamilyDetails = async () => {
    const dev_id = isUpdateMode ? devotee_id : devoteeId;
    if (dev_id) {
      const familyDetails = await apiHandler(
        () => getDevoteeFamilyDetails(dev_id),
        {
          onLoadingChange: setLoading,
          onError: (error) => {
            showMessage(error, 'error');
          },
        }
      );
      const transformedFamilyMembers: FamilyDetailResponseBody[] =
        familyDetails.map((member) => {
          return {
            id: member.id,
            devotee_name: member.devotee_name,
            mobile1: member.mobile1,
            relation_type: member.relation_type,
            email: member.email,
            dob: member.dob,
            status: member.status,
          };
        });

      setFamilyList(transformedFamilyMembers);
    }
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      const relations = await apiHandler(() => getAllRelations(), {
        onLoadingChange: setLoading,
        onError: (error) => {
          showMessage(error, 'error');
        },
      });
      const relationOptions = relations.map((relation: OptionBase) => ({
        label: relation.relationship_name,
        value: relation.id,
      }));
      setRelationList(relationOptions);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchFamilyDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devotee_id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-w-0">
      {!disabled && (
        <>
          <span className="inline-block mb-6 text-base">
            Create/Choose a family member you’d like to register as a devotee.
          </span>
          <div className="flex md:flex-row flex-col gap-4 justify-between items-center w-full bg-gray-100 rounded-2xl px-4 py-6">
            <div className="flex gap-4 items-center">
              <HiOutlineUserGroup size={50} />
              <div className="flex flex-col gap-1">
                <span className="text-base">
                  Add family members to the devotee
                </span>
                <span className="text-sm">Add a new member to your family</span>
              </div>
            </div>
            <Button
              className="w-fit px-8"
              variant="outline-primary"
              onClick={() => setOpen(true)}
            >
              <div className="flex items-center gap-2">
                <GoPlusCircle />
                <span>Add New Member</span>
              </div>
            </Button>
          </div>
        </>
      )}
      {familyList.length > 0 && (
        <div className="mt-6">
          <DataGridTable
            columns={columns}
            rows={familyList}
            enablePagination={false}
            checkboxSelection={false}
          />
        </div>
      )}
      {!!devoteeId && (
        <div className="flex justify-end w-full mt-10">
          <Button
            variant="primary"
            className="w-fit"
            onClick={() => clickHandler()}
          >
            Complete Registration
          </Button>
        </div>
      )}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Add Family Members"
        description="Fill in the details to add a new member."
        size="xl"
        contentClassName="p-7"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-36">
          <TextInput
            id="devotee_name"
            name="devotee_name"
            placeholder="Devotee Name"
            label="Devotee Name"
            value={formik.values.devotee_name}
            onChange={formik.handleChange}
            required={true}
            error={
              formik.errors.devotee_name && formik.touched.devotee_name
                ? formik.errors.devotee_name
                : null
            }
          />
          <MobileNumberInput
            id="mobile"
            name="mobile"
            placeholder="Devotee Mobile"
            label="Devotee Mobile"
            value={formik.values.mobile ?? ''}
            onChange={formik.handleChange}
            required={true}
            error={
              formik.errors.mobile && formik.touched.mobile
                ? formik.errors.mobile
                : null
            }
          />

          <DatePicker
            placeholder="Devotee Date of Birth"
            label="Devotee Date of Birth"
            value={
              formik.values.date_of_birth
                ? dayjs(formik.values.date_of_birth)
                : null
            }
            onChange={(e) => formik.setFieldValue('date_of_birth', e)}
            required={true}
            error={
              formik.errors.date_of_birth && formik.touched.date_of_birth
                ? formik.errors.date_of_birth
                : null
            }
          />
          <TextInput
            id="email"
            name="email"
            placeholder="Devotee Email"
            label="Devotee Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            required={true}
            error={
              formik.errors.email && formik.touched.email
                ? formik.errors.email
                : null
            }
          />
          <DropdownField
            options={relationList}
            placeholder="Relationship Type"
            label="Relationship Type"
            value={formik.values.relationship_type_id}
            onChange={(e) => formik.setFieldValue('relationship_type_id', e)}
            required={true}
            error={
              formik.errors.relationship_type_id &&
              formik.touched.relationship_type_id
                ? formik.errors.relationship_type_id
                : null
            }
          />
          <DropdownField
            options={statusOptions}
            placeholder="Status"
            label="Status"
            value={formik.values.is_active}
            onChange={(e) => formik.setFieldValue('is_active', e)}
            required={true}
            error={
              formik.errors.is_active && formik.touched.is_active
                ? formik.errors.is_active
                : null
            }
          />
        </div>
        <div className="flex justify-end w-full mt-10">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => formik.handleSubmit()}>
            {isUpdateMode ? 'Update' : 'Add'}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default FamilyDetailsForm;
