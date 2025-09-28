import Modal from '../common/modal/Modal';
import type { PaymentRecepitProps } from '../../types/pooja-booking.types';
import Button from '../common/button/Button';
import { MdLocalPrintshop, MdOutlineFileDownload } from 'react-icons/md';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';

const PaymentRecepit: React.FC<PaymentRecepitProps> = ({
  open,
  setOpen,
  paymentDate,
  receiptNumber,
  devoteeId,
  devoteeName,
  devoteeMobile,
  poojaName,
  poojaDate,
  poojaType,
  additionalNotes,
  paymentType,
  paymentAmount,
  referenceId,
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    onPrintError: (error) => {
      console.error(error);
    },
  });

  return (
    <Modal
      isOpen={open}
      onClose={() => setOpen(false)}
      title="Pooja Booking Recepit"
      description="View and Download your Recepit"
      size="lg"
      className="w-full"
      contentClassName="w-full"
    >
      <div className="flex flex-col justify-center gap-2">
        <div
          ref={printRef}
          className="flex flex-col justify-center print:min-w-screen print:min-h-screen print:shadow-none print:px-30"
        >
          <div className="flex justify-between mb-8">
            <span className="text-sm">{paymentDate}</span>
            <span>Receipt No: #{receiptNumber}</span>
          </div>
          <div className="rounded-xl bg-gray-100 p-4">
            <div className="grid md:grid-cols-3 grid-cols-1 gap-10">
              <div className="flex flex-col gap-2">
                <span>Devotee Id</span>
                <span>{devoteeId}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Devotee Name</span>
                <span>{devoteeName}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Devotee Mobile</span>
                <span>{devoteeMobile}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Pooja Name</span>
                <span>{poojaName}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Pooja Date</span>
                <span>{poojaDate}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Pooja Type</span>
                <span>{poojaType}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-10">
              <span>Additional Notes</span>
              <span>{additionalNotes}</span>
            </div>
          </div>
          <div className="rounded-xl bg-gray-100 p-4 mt-4">
            <div className="grid md:grid-cols-3 grid-cols-1 gap-10">
              <div className="flex flex-col gap-2">
                <span>Total Amount</span>
                <span>{paymentAmount}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span>Payment Type</span>
                <span>{paymentType}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="inline-block text-nowrap">
                  Payment Reference
                </span>
                <span>{referenceId}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 justify-start py-8">
            <span>Your Signature goes here</span>
            <span className="text-xs">Authorized Signature</span>
          </div>
        </div>
        <div className="flex gap-6 justify-end">
          <Button variant="secondary" onClick={handlePrint}>
            <div className="flex justify-center text-black items-center gap-2">
              <MdLocalPrintshop size={18} />
              Print
            </div>
          </Button>
          <Button variant="primary" onClick={() => {}}>
            <div className="flex justify-center items-center gap-2">
              <MdOutlineFileDownload size={18} />
              Download
            </div>
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PaymentRecepit;
