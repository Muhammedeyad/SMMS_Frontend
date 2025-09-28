import { useState } from 'react';
import StepperForm from '../../components/stepper-form/StepperForm';
import AdditionalDetails from '../devotee-registration/AdditionalDetails';
import FamilyDetailsForm from '../devotee-registration/FamilyDetailsForm';
import JatagamNativityDetails from '../devotee-registration/JatagamNativityDetails';
import PersonalInformation from '../devotee-registration/PersonalInformation';
import ProfessionalDetails from '../devotee-registration/ProfessionalDetails';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useParams } from 'react-router-dom';
import { FORM_TYPE } from '../../constants/types';

const BranchDevoteeForm = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleStepChange = (stepIndex: number) => {
    setActiveStep(stepIndex);
  };

  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  const { id, type } = useParams();

  const isCreateMode = type === FORM_TYPE.CREATE;

  const steps = [
    {
      stepName: 'Personal Information',
      stepContent: (
        <PersonalInformation
          onNextClick={handleStepChange}
          devoteeId={id ? Number(id) : null}
          isUpdateMode={isAuthenticated}
          isCreateMode={isCreateMode}
        />
      ),
    },
    {
      stepName: 'Professional Details',
      stepContent: (
        <ProfessionalDetails
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
          disabled={true}
          devotee_id={id ? Number(id) : null}
        />
      ),
    },
    {
      stepName: 'Jatakam & Nativity Details',
      stepContent: (
        <JatagamNativityDetails
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
          disabled={true}
          devotee_id={id ? Number(id) : null}
        />
      ),
    },
    {
      stepName: 'Additional Details',
      stepContent: (
        <AdditionalDetails
          onNextClick={handleStepChange}
          isUpdateMode={isAuthenticated}
          disabled={true}
          devotee_id={id ? Number(id) : null}
        />
      ),
    },
    {
      stepName: 'Family Details',
      stepContent: (
        <FamilyDetailsForm
          isUpdateMode={isAuthenticated}
          disabled={true}
          devotee_id={id ? Number(id) : null}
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

export default BranchDevoteeForm;
