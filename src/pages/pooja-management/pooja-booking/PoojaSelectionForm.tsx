import { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import DropdownField from '../../../components/common/dropdown/Dropdown';
import type { OptionBase } from '../../../types/common.types';
import { useFormik } from 'formik';
import TextInput from '../../../components/common/text-input/TextInput';
import TextAreaInput from '../../../components/common/text-input/TextareaInput';
import type { PoojaSelectionFormData } from '../../../types/pooja-booking.types';
import Button from '../../../components/common/button/Button';
import DatePicker from '../../../components/common/date-input/DatePicker';
import { POOJA_TYPES } from '../../../constants/types';
import { apiHandler } from '../../../utils/api-handler';
import { useDebouncedCallback } from '../../../hooks/useDebouncedCallback';
import { useSnackbar } from '../../../hooks/useSnackbar';
import { DEBOUNCE_MS } from '../../../constants/common-constants';
import { getPoojaDetailsBySearch } from '../../../services/pooja-booking-service';

const initialValues: PoojaSelectionFormData = {
  poojaDetails: null as OptionBase | null,
  poojaId: '',
  poojaName: '',
  poojaDate: null,
  poojaFromDate: null,
  poojaToDate: null,
  poojaThiti: '',
  poojaStar: '',
  poojaAmount: '',
  poojaDescription: '',
};

const PoojaSelectionForm: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const [poojaList, setPoojaList] = useState<OptionBase[]>([]);

  const { showMessage } = useSnackbar();

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: () => {},
    // validationSchema: poojaSelectionSchema,
  });

  const handleSearch = useDebouncedCallback<[string]>(
    (search: string, signal?: AbortSignal) => {
      (async () => {
        const poojaList = await apiHandler(
          () => getPoojaDetailsBySearch(search, { signal }),
          {
            handleLoading: false,
            onError: (error) => {
              showMessage(error, 'error');
            },
          }
        );
        if (poojaList) {
          setPoojaList(
            poojaList.map((pooja) => ({
              label: pooja.pooja_display_name,
              value: pooja.id,
              ...pooja,
            }))
          );
        }
      })();
    },
    DEBOUNCE_MS.SEARCH
  );

  useEffect(() => {
    formik.setFieldValue('poojaName', formik.values.poojaDetails?.label);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.poojaDetails]);

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <span className="inline-block md:pt-2 pb-6 text-base md:text-lg">
        Search & Choose a Pooja youd like to Book
      </span>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DropdownField
          label="Search Pooja"
          placeholder={
            <div className="flex items-center gap-2 text-orange-550">
              <IoSearchOutline className="text-sm" />
              <span>Pooja Name + Type + Branch Name</span>
            </div>
          }
          options={poojaList}
          value={formik.values.poojaDetails}
          onChange={(opt) => formik.setFieldValue('poojaDetails', opt)}
          onInputChange={(input) => {
            handleSearch(input || ' ');
          }}
          showDropdownIndicator={false}
        />
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            formik.values?.poojaName?.split('-')[1] === POOJA_TYPES.ONE_TIME ||
            formik.values?.poojaName?.split('-')[1] === POOJA_TYPES.LIFE_TIME
              ? 'opacity-100 translate-y-0 max-h-[200px]'
              : 'opacity-0 translate-y-4 max-h-0'
          }`}
        >
          {formik.values?.poojaName?.split('-')[1] === POOJA_TYPES.ONE_TIME && (
            <DatePicker
              label="Pooja Date"
              value={formik.values.poojaDate}
              onChange={(date) => formik.setFieldValue('poojaDate', date)}
            />
          )}

          {formik.values?.poojaName?.split('-')[1] ===
            POOJA_TYPES.LIFE_TIME && (
            <DatePicker
              label="Date & Month"
              placeholder="Select Date & Month"
              value={formik.values.poojaDate}
              onChange={(date) => formik.setFieldValue('poojaDate', date)}
            />
          )}
        </div>
      </div>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          formik.values?.poojaName?.split('-')[1] === POOJA_TYPES.ANNUALY
            ? 'opacity-100 translate-y-0 max-h-[200px]'
            : 'opacity-0 translate-y-4 max-h-0'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <DatePicker
            label="From Date"
            placeholder="Select From Date"
            value={formik.values.poojaFromDate}
            onChange={(date) => formik.setFieldValue('poojaFromDate', date)}
          />
          <DatePicker
            label="To Date"
            placeholder="Select To Date"
            value={formik.values.poojaToDate}
            onChange={(date) => formik.setFieldValue('poojaToDate', date)}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <TextInput
            id="poojaStar"
            name="poojaStar"
            label="Star"
            placeholder="Enter Star"
            value={formik.values.poojaStar}
            onChange={formik.handleChange}
          />
          <TextInput
            id="poojaThiti"
            name="poojaThiti"
            label="Star"
            placeholder="Enter Thiti"
            value={formik.values.poojaThiti}
            onChange={formik.handleChange}
          />
        </div>
      </div>
      <div className="flex md:flex-row flex-col mt-6 gap-8">
        <TextInput
          id="poojaAmount"
          name="poojaAmount"
          placeholder="Pooja Amount"
          label="Pooja Amount"
          value={formik.values.poojaDetails?.pooja_amount as string}
          onChange={() => {}}
          disabled={true}
        />
        <TextAreaInput
          id="additionalNotes"
          name="additionalNotes"
          placeholder="Enter Additional Notes"
          label="Additional Notes"
          value={formik.values.poojaDescription}
          onChange={formik.handleChange}
        />
      </div>
      <div className="flex justify-center md:justify-end md:px-4 py-8">
        <Button variant="primary" onClick={onNext}>
          Proceed to Pay
        </Button>
      </div>
    </div>
  );
};

export default PoojaSelectionForm;
