import { useEffect, useState } from 'react';
import StepperForm from '../../components/stepper-form/StepperForm';
import PersonalInformation from './PersonalInformation';
import FamilyDetailsForm from './FamilyDetailsForm';
import ProfessionalDetails from './ProfessionalDetails';
import { FaUser } from 'react-icons/fa6';
import { useDispatch, useSelector } from 'react-redux';
import { resetHeader, setHeader } from '../../store/slices/headerSlice';
import AdditionalDetails from './AdditionalDetails';
import JatagamNativityDetails from './JatagamNativityDetails';
import type { RootState } from '../../store/store';
import { setActiveMenu } from '../../store/slices/menuSlice';
import { MENU_DATA } from '../../constants/common-constants';

const DevoteeForm = () => {
  const [activeStep, setActiveStep] = useState(0);

  const devotee_id = useSelector(
    (state: RootState) => state.user.user.devotee_id
  );

  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  const dispatch = useDispatch();

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(
        setHeader({
          icon: <FaUser className="text-2xl rounded-full" />,
          title: 'Devotee Registration',
          description: 'Fill in the details to register a new devotee.',
        })
      );
      dispatch(setActiveMenu(MENU_DATA.DEVOTEE.REGISTER));
    } else {
      dispatch(
        setHeader({
          icon: <FaUser className="text-2xl rounded-full" />,
          title: 'Update Devotee',
          description: 'Fill in the details to update the devotee.',
        })
      );
    }
    return () => {
      dispatch(resetHeader());
    };
  }, [dispatch, isAuthenticated]);

  const handleStepChange = (stepIndex: number) => {
    setActiveStep(stepIndex);
  };

  const steps = [
    {
      stepName: 'Personal Information',
      stepContent: (
        <PersonalInformation
          onNextClick={handleStepChange}
          devoteeId={devotee_id}
          isUpdateMode={isAuthenticated}
        />
      ),
    },
    {
      stepName: 'Professional Details',
      stepContent: (
        <ProfessionalDetails
          devotee_id={devotee_id}
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
        />
      ),
    },
    {
      stepName: 'Jatakam & Nativity Details',
      stepContent: (
        <JatagamNativityDetails
          devotee_id={devotee_id}
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
        />
      ),
    },
    {
      stepName: 'Additional Details',
      stepContent: (
        <AdditionalDetails
          devotee_id={devotee_id}
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
        />
      ),
    },
    {
      stepName: 'Family Details',
      stepContent: (
        <FamilyDetailsForm
          devotee_id={devotee_id}
          isUpdateMode={isAuthenticated}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col flex-1 w-full h-full min-h-0 bg-white rounded-lg">
      <StepperForm
        steps={steps}
        activeStep={activeStep}
        onStepChange={handleStepChange}
      />
    </div>
  );
};

export default DevoteeForm;
