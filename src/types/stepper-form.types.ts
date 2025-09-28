export type StepperFormProps = {
  steps: {
    stepName: string;
    stepContent: React.ReactNode;
  }[];
  handleStepNavigation?: boolean;
  activeStep?: number;
  onStepChange?: (stepIndex: number) => void;
};
