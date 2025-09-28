import { useEffect, useState } from 'react';
import StepperForm from '../../../components/stepper-form/StepperForm';
import BookingDetailsForm from './BookingDetailsForm';
import { useDispatch } from 'react-redux';
import { setHeader } from '../../../store/slices/headerSlice';
import { HiMiniFire } from 'react-icons/hi2';
import PoojaSelectionForm from './PoojaSelectionForm';
import PaymentDetails from './PaymentDetails';

const PoojaBooking = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const dispatch = useDispatch();

  const handleStepChange = (stepIndex: number) => {
    setActiveStep(stepIndex);
  };

  useEffect(() => {
    dispatch(
      setHeader({
        icon: <HiMiniFire className="text-2xl rounded-full" />,
        title: 'Pooja Booking',
        description: 'Fill in the details to book a pooja.',
        additionalContent: <span className="text-sm">Booking ID: </span>,
      })
    );
  }, [dispatch]);

  const steps = [
    {
      stepName: 'Booking Details',
      stepContent: <BookingDetailsForm onNext={() => handleStepChange(1)} />,
    },
    {
      stepName: 'Pooja Selection',
      stepContent: <PoojaSelectionForm onNext={() => handleStepChange(2)} />,
    },
    {
      stepName: 'Payment Details',
      stepContent: <PaymentDetails />,
    },
  ];

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full h-full">
      <StepperForm
        steps={steps}
        activeStep={activeStep}
        onStepChange={handleStepChange}
      />
    </div>
  );
};

export default PoojaBooking;
