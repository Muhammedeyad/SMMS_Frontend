import { useFormik } from 'formik';
import TextInput from '../../../components/common/text-input/TextInput';
import DropdownField from '../../../components/common/dropdown/Dropdown';
import DatePicker from '../../../components/common/date-input/DatePicker';
import type { OptionBase } from '../../../types/common.types';
import type { PoojaBookingForm } from '../../../types/pooja-booking.types';
import { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import Button from '../../../components/common/button/Button';
import { bookingDetailsSchema } from '../../../validators/pooja-booking-validator';
import { poojaChannelOptions } from '../../../constants/options';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../store/store';
import dayjs from 'dayjs';

const BookingDetailsForm = ({ onNext }: { onNext: () => void }) => {
  const initialValues: PoojaBookingForm = {
    devoteeDetails: null,
    bookingChannel: null,
    bookingDate: dayjs(Date.now()),
    sankalpamDevoteeName: '',
    samashtiName: '',
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: () => {
      onNext();
    },
    validationSchema: bookingDetailsSchema,
  });

  const [devoteeSearch, setDevoteeSearch] = useState<string>('');
  const [devoteeList, setDevoteeList] = useState<OptionBase[]>([]);

  const { devotee_id, name, phone } = useSelector(
    (state: RootState) => state.user.user
  );

  useEffect(() => {
    setDevoteeList([]);
  }, [devoteeSearch]);

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <div className="grid grid-cols-1 gap-6">
        {!devotee_id && (
          <>
            <div className="grid grid-cols-1">
              <DropdownField
                label="Search Devotee Name"
                placeholder={
                  <div className="flex items-center gap-2 text-orange-550">
                    <IoSearchOutline className="text-sm" />
                    <span>Search devotee by name, id, or phone</span>
                  </div>
                }
                options={devoteeList}
                value={formik.values.devoteeDetails}
                onChange={(opt) => formik.setFieldValue('devoteeDetails', opt)}
                onInputChange={(input) => setDevoteeSearch(input)}
                showDropdownIndicator={false}
              />
            </div>

            <div className="relative w-full h-2">
              <span className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300 to-transparent"></span>
            </div>
          </>
        )}

        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${devotee_id ? 'mt-3 md:mt-6' : ''}`}
        >
          <TextInput
            label="Devotee ID"
            placeholder="Enter devotee ID"
            value={devotee_id ?? ''}
            readOnly={true}
            required={true}
          />
          <TextInput
            label="Devotee Name"
            placeholder="Enter devotee name"
            value={name ?? ''}
            readOnly={true}
            required={true}
          />
          <TextInput
            label="Mobile Number"
            placeholder="Enter mobile number"
            value={phone ?? ''}
            readOnly={true}
            required={true}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DropdownField
            label="Booking Channel"
            placeholder="Select channel"
            options={poojaChannelOptions}
            value={formik.values.bookingChannel}
            onChange={(opt) => formik.setFieldValue('bookingChannel', opt)}
            required={true}
            error={
              formik.errors.bookingChannel && formik.touched.bookingChannel
                ? formik.errors.bookingChannel
                : null
            }
          />
          <DatePicker
            label="Booking Date"
            value={formik.values.bookingDate}
            readOnly={true}
            required={true}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextInput
            id="sankalpamDevoteeName"
            name="sankalpamDevoteeName"
            label="Sankalpam Devotee Name"
            placeholder="Enter Sankalpam Devotee Name"
            value={formik.values.sankalpamDevoteeName}
            onChange={formik.handleChange}
            required={true}
            error={
              formik.errors.bookingChannel && formik.touched.bookingChannel
                ? formik.errors.bookingChannel
                : null
            }
          />
          <TextInput
            id="samashtiName"
            name="samashtiName"
            label="Samashti Name"
            placeholder="Enter Samashti Name"
            value={formik.values.samashtiName}
            onChange={formik.handleChange}
            required={true}
            error={
              formik.errors.samashtiName && formik.touched.samashtiName
                ? formik.errors.samashtiName
                : null
            }
          />
        </div>
      </div>
      <div className="flex justify-end px-4 py-8 mt-4">
        <Button variant="primary" onClick={() => formik.handleSubmit()}>
          Next
        </Button>
      </div>
    </div>
  );
};

export default BookingDetailsForm;
