"use client";

import React, { useState } from "react";
import { Box, Card, Typography } from "@mui/material";
import { RegistrationContainer } from "./forms/container/RegistrationContainer";
import { RegistrationStepper } from "./stepper/components/RegistrationStepper";
import { InvestorAssignmentContainer } from "./forms/container/InvestorAssignmentContainer";

interface RegistrationLayoutProps {
  patrimonio: string;
  onCancel: () => void;
  onFinish: (data: any) => void;
  initialData?: any;
  codsubg: string;
  mode?: "create" | "edit";
  emisionId?: string;
  children?: React.ReactNode;
  isPatrimonioLoading?: boolean;
  usuario: string;
}

export const RegistrationLayout = ({
  patrimonio,
  onCancel,
  onFinish,
  initialData,
  children,
  codsubg,
  mode = "create",
  emisionId,
  isPatrimonioLoading,
  usuario,
}: RegistrationLayoutProps) => {
  const [activeStep, setActiveStep] = useState(0);
  const [emissionData, setEmissionData] = useState<any>(initialData || null);

  const handleNext = (data: any) => {
    setEmissionData((prev: any) => ({ ...prev, ...data }));
    setActiveStep(1);
  };

  const titleText =
    mode === "edit" && emisionId
      ? `Editar emisión: ${emisionId}`
      : "Registro de emisión";

  return (
    <Box sx={{ mt: "-20px" }}>
      <Card
        sx={{
          backgroundColor: "#FFFFFF",
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
          mb: "24px",
        }}
      >
        {children}
      </Card>
      <Box sx={{ mt: "20px", textAlign: "center", mb: "40px" }}>
        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "20px",
            mb: "24px",
          }}
        >
          Patrimonio: {patrimonio}
        </Typography>

        <RegistrationStepper activeStep={activeStep} />
      </Box>

      {activeStep === 0 ? (
        <RegistrationContainer
          onCancel={onCancel}
          onNext={handleNext}
          initialData={initialData}
          codsubg={codsubg}
          isEdit={mode === "edit"}
          isPatrimonioLoading={isPatrimonioLoading}
          nemonico={mode === "edit" ? emisionId : undefined}
        />
      ) : (
        <InvestorAssignmentContainer
          onCancel={() => setActiveStep(0)}
          onFinish={(investors) => onFinish({ ...emissionData, investors })}
          emissionData={emissionData}
          codsubg={codsubg}
          mode={mode}
          nemonico={emisionId}
          usuario={usuario}
          patrimonioName={patrimonio}
        />
      )}
    </Box>
  );
};
