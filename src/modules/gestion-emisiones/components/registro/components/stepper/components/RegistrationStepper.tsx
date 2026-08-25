"use client";

import { Stepper, Box, StepLabel, Step } from "@mui/material";
import { ColorlibStepIcon } from "./ColorlibStepIcon";
import { ColorlibConnector } from "../styles/ColorlibConnector.styles";

interface RegistrationStepperProps {
  activeStep: number;
}

export const RegistrationStepper = ({
  activeStep,
}: RegistrationStepperProps) => {
  const steps = ["Datos de la emisión", "Inversionistas"];

  return (
    <Box sx={{ maxWidth: "400px", mx: "auto" }}>
      <Stepper
        alternativeLabel
        activeStep={activeStep}
        connector={<ColorlibConnector />}
      >
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel
              StepIconComponent={(props) => (
                <ColorlibStepIcon {...props} icon={index + 1} />
              )}
              sx={{
                "& .MuiStepLabel-label": {
                  mt: "8px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: index <= activeStep ? "#1164E7" : "#667085",
                  "&.Mui-active": { color: "#1164E7" },
                  "&.Mui-completed": { color: "#1164E7" },
                },
              }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};
