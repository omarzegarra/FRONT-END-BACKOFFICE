import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import { StepButton, StepConnector, StepLabel, styled, useMediaQuery, useTheme } from "@mui/material";
import { CustomStepIcon } from "./CustomStepIcon";
import Typography from "@mui/material/Typography";

export const StepConnectorFigma = styled(StepConnector)(() => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return {
  "& .MuiStepConnector-line": {
    borderTopWidth: 2,
    width: isMobile ? 20 : 50,
    marginLeft: "auto",
    marginRight: "auto",
    borderColor: "#CBD5E1",
  },
}
});

export const JuridicalStepper = ({
  activeStep,
  steps,
  onStepChange,
}: {
  activeStep: number;
  steps: { title: string; path: string; isCompleted: boolean; isNavigable?: boolean }[];
  onStepChange: (path: string) => void;
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Stepper
      nonLinear
      alternativeLabel
      activeStep={activeStep}
      connector={<StepConnectorFigma />}
    >
      {steps.map((step, index) => {
        const isCompleted = step.isCompleted;
        const isActive = index === activeStep;
        const isNavigable = step.isNavigable ?? isCompleted;

        return (
          <Step key={index} completed={isCompleted} active={isActive}>
            <StepButton
              disableRipple
              onClick={() => isNavigable && !isActive && onStepChange(step.path)}
              sx={{
                cursor: isNavigable && !isActive ? "pointer" : "default",
                padding: isMobile ? "8px 16px" : "12px 24px",
              }}
            >
              <StepLabel
                StepIconComponent={CustomStepIcon}
                optional={
                  isActive ? (
                    <Typography
                      component="span"
                      sx={{
                        display: "inline-block",
                        fontSize: 10,
                        fontWeight: 600,
                        color: "#FFFFFF",
                        backgroundColor: "#0162DD",
                        borderRadius: "10px",
                        px: "6px",
                        py: "1px",
                        mt: isMobile ? 0 : "-4px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Editando
                    </Typography>
                  ) : null
                }
                sx={{
                  "& .MuiStepLabel-label": {
                    fontSize: isMobile ? 0 : 13,
                    color: "#64748B",
                    mt: isMobile ? 1 : 2,
                    fontWeight: 500,
                    visibility: isMobile ? "hidden" : "visible",
                  },

                  "& .MuiStepLabel-label.Mui-active": {
                    color: "#0162DD",
                  },

                  "& .MuiStepLabel-label.Mui-completed": {
                    color: "#0162DD",
                  },

                  "& .MuiStepLabel-iconContainer": {
                    paddingRight: isMobile ? 0 : "8px",
                  },
                }}
              >
                {step.title}
              </StepLabel>
            </StepButton>
          </Step>
        );
      })}
    </Stepper>
  );
};
