import DatePicker from '../../../components/common/date-input/DatePicker';
import { useFormik } from 'formik';
import TextInput from '../../../components/common/text-input/TextInput';
import type { PaymentDetailsFormData } from '../../../types/pooja-booking.types';
import Button from '../../../components/common/button/Button';
import PaymentRecepit from '../../../components/pooja-management/PaymentRecepit';
import { useState } from 'react';

const initialValues: PaymentDetailsFormData = {
  paymentDate: null,
  paymentAmount: '',
  paymentReference: '',
  paymentType: '',
  paymentBank: '',
  paymentAccountNumber: '',
};

const PaymentDetails: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });

  return (
    <div className="h-full flex-1 min-h-0 overflow-y-auto no-scrollbar scroll-smooth">
      <span className="inline-block md:pt-2 pb-2 md:pb-6 text-base md:text-lg">
        Pooja Payment Details
      </span>
      <div className="flex md:flex-row flex-col gap-6 mt-6">
        <DatePicker
          label="Payment Date"
          value={formik.values.paymentDate}
          readOnly={true}
        />
        <TextInput
          label="Payment Amount"
          placeholder="Enter payment amount"
          value={formik.values.paymentAmount}
          onChange={(e) => {
            formik.setFieldValue('paymentAmount', e.target.value);
          }}
          readOnly={true}
        />
      </div>

      <div className="flex md:flex-row flex-col mt-6 gap-8">
        <TextInput
          label="Payment Type"
          placeholder="Enter payment type"
          value={formik.values.paymentType}
          onChange={(e) => {
            formik.setFieldValue('paymentType', e.target.value);
          }}
        />
        <TextInput
          label="Payment Bank"
          placeholder="Enter payment bank"
          value={formik.values.paymentBank}
          onChange={(e) => {
            formik.setFieldValue('paymentBank', e.target.value);
          }}
        />
      </div>

      <div className="flex md:flex-row flex-col mt-6 gap-8">
        <TextInput
          label="Payment Reference ID"
          placeholder="Enter payment reference id"
          value={formik.values.paymentReference}
          onChange={(e) => {
            formik.setFieldValue('paymentReference', e.target.value);
          }}
        />
        <TextInput
          label="Payment Account Number"
          placeholder="Enter payment account number"
          value={formik.values.paymentAccountNumber}
          onChange={(e) => {
            formik.setFieldValue('paymentAccountNumber', e.target.value);
          }}
        />
      </div>
      <div className="flex justify-center md:justify-end md:px-4 py-8 mt-8">
        <Button variant="primary" onClick={() => setOpen(true)}>
          Generate Receipt
        </Button>
      </div>
      <PaymentRecepit
        open={open}
        setOpen={setOpen}
        paymentDate={formik.values.paymentDate?.toISOString() || ''}
        receiptNumber={formik.values.paymentReference}
        devoteeId={formik.values.paymentReference}
        devoteeName={formik.values.paymentReference}
        devoteeMobile={formik.values.paymentReference}
        poojaName={formik.values.paymentReference}
        poojaDate={formik.values.paymentReference}
        poojaType={formik.values.paymentReference}
        additionalNotes={formik.values.paymentReference}
        paymentType={formik.values.paymentReference}
        paymentAmount={formik.values.paymentReference}
        referenceId={formik.values.paymentReference}
      />
    </div>
  );
};

export default PaymentDetails;
