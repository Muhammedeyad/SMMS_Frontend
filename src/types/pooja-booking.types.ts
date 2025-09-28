import type { Dayjs } from 'dayjs';
import type { OptionBase } from './common.types';

export type PoojaBookingState = {
  pooja_booking_id: number | null;
};

export type PoojaBookingForm = {
  devoteeDetails: OptionBase | null;
  bookingChannel: OptionBase | null;
  bookingDate: Dayjs | null;
  sankalpamDevoteeName: string;
  samashtiName: string;
};

export type PoojaSelectionFormData = {
  poojaDetails: OptionBase | null;
  poojaId: string;
  poojaName: string;
  poojaDate: Dayjs | null;
  poojaFromDate: Dayjs | null;
  poojaToDate: Dayjs | null;
  poojaThiti: string;
  poojaStar: string;
  poojaAmount: string;
  poojaDescription: string;
};

export type PaymentDetailsFormData = {
  paymentDate: Dayjs | null;
  paymentAmount: string;
  paymentReference: string;
  paymentType: string;
  paymentBank: string;
  paymentAccountNumber: string;
};

export type PaymentRecepitProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  paymentDate: string;
  receiptNumber: string;
  devoteeId: string;
  devoteeName: string;
  devoteeMobile: string;
  poojaName: string;
  poojaDate: string;
  poojaType: string;
  additionalNotes: string;
  paymentType: string;
  paymentAmount: string;
  referenceId: string;
};

export type PoojaSearchResponse = {
  id: number;
  branch_id: number;
  branch_name: string;
  pooja_type_id: number;
  pooja_type_code: string;
  pooja_type_name: string;
  pooja_category_id: number;
  pooja_category_name: string;
  lunar_year: string;
  lunar_month: string;
  star: string;
  paksham: string;
  thithi: string;
  festival_name: string;
  pooja_name: string;
  pooja_display_name: string;
  pooja_amount: string;
  available_slots: number;
  booked_slots: number;
  pooja_time: string;
  special_instructions: string;
  row_version: number;
  is_latest_version: number;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string | null;
};
