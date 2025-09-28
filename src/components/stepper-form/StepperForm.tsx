import { useState } from 'react';
import { Box, Stepper, Step, StepLabel } from '@mui/material';
import type { StepperFormProps } from '../../types/stepper-form.types';
import {
  StepLabelStyles,
  StepperStyles,
  StepStyles,
} from './stepper-form.styles';

const StepperForm: React.FC<StepperFormProps> = ({
  steps,
  activeStep,
  onStepChange,
}) => {
  const minIndex = 0;
  const maxIndex = steps.length - 1;
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleStepChange = (stepIndex: number) => {
    if (stepIndex < minIndex || stepIndex > maxIndex) return;
    if (onStepChange) {
      onStepChange(stepIndex);
    } else {
      setActiveStepIndex(stepIndex);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        minHeight: 0,
      }}
    >
      <Box
        sx={{
          overflowX: 'auto',
          overflowY: 'hidden',
          whiteSpace: 'nowrap',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          borderBottom: '1px solid var(--border-gray)',
        }}
      >
        <Stepper
          activeStep={activeStep}
          connector={null}
          nonLinear
          classes={StepperStyles}
          sx={{ display: 'inline-flex', flexWrap: 'nowrap', gap: 2, px: 1 }}
        >
          {steps.map((step, index) => {
            const isActive = (activeStep ?? activeStepIndex) === index;
            return (
              <Step
                key={step.stepName}
                classes={StepStyles}
                sx={{ flex: '0 0 auto' }}
              >
                <StepLabel
                  classes={StepLabelStyles}
                  slotProps={{
                    stepIcon: {
                      sx: {
                        color: '',
                        '&.Mui-active': { color: 'var(--primary-color)' },
                        '&.Mui-completed': { color: 'var(--primary-color)' },
                      },
                    },
                  }}
                  sx={{
                    '& .MuiStepLabel-label': {
                      display: {
                        xs: isActive ? 'inline' : 'none',
                        sm: 'inline',
                      },
                      whiteSpace: 'nowrap',
                    },
                  }}
                  onClick={() =>
                    onStepChange?.(index) ?? handleStepChange(index)
                  }
                  style={{ cursor: 'pointer' }}
                >
                  {step.stepName}
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </Box>

      <Box
        sx={{
          mt: 3,
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {steps[activeStep ?? activeStepIndex]?.stepContent}
      </Box>
    </Box>
  );
};

export default StepperForm;
