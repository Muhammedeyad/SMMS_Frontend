import * as Yup from 'yup';
import { Dayjs } from 'dayjs';

export const bookingDetailsSchema = Yup.object().shape({
  devoteeDetails: Yup.object().required('Devotee details are required'),

  bookingChannel: Yup.object().required('Booking channel is required'),

  bookingDate: Yup.mixed<Dayjs>()
    .required('Booking date is required')
    .test(
      'is-valid-date',
      'Invalid date',
      (value) => value == null || value.isValid()
    ),

  sankalpamDevoteeName: Yup.string()
    .trim()
    .required('Sankalpam devotee name is required'),

  samashtiName: Yup.string().trim().required('Samashti name is required'),
});
