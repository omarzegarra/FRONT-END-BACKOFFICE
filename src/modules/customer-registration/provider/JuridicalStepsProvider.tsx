"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { JuridicalPersonStep } from "modules/customer-registration/consts/enum";
import { ONBOARDING_JURIDICAL_PERSON_STEPS } from "modules/customer-registration/consts/onboarding-steps";
import { BaseStep } from "modules/customer-registration/interface/onboarding-steps.interface";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGeneralDataJuridicalStore } from "modules/customer-registration/registration-card/juridical-person/modules/general-data-juridical/store/useGeneralDataJuridicalStore";
import { getShareholderStepTitle } from "modules/customer-registration/utils/getShareholderLabels";

type JuridicalOnboardingSteps = Record<JuridicalPersonStep, BaseStep>;
type JuridicalFlowStep = BaseStep | BaseStep[];
type JuridicalStepGroup = {
  title: string;
  steps: BaseStep[];
};

interface JuridicalStepsContextType {
  onboardingSteps: JuridicalOnboardingSteps;
  flowSteps: JuridicalFlowStep[];
  steps: JuridicalStepGroup[];
}

const JuridicalStepsContext = createContext<JuridicalStepsContextType | null>(
  null,
);

const buildOnboardingJuridicalSteps = (
  company?: string,
  accountType?: string,
): JuridicalOnboardingSteps => ({
  ...ONBOARDING_JURIDICAL_PERSON_STEPS,
  [JuridicalPersonStep.REGISTER_SHAREHOLDER]: {
    ...ONBOARDING_JURIDICAL_PERSON_STEPS[JuridicalPersonStep.REGISTER_SHAREHOLDER],
    title: getShareholderStepTitle(company, accountType),
  },
});

const buildJuridicalFlowSteps = (
  onboardingSteps: JuridicalOnboardingSteps,
): JuridicalFlowStep[] => [
  onboardingSteps[JuridicalPersonStep.PERSONAL_DATA_JURIDICAL],
  onboardingSteps[JuridicalPersonStep.AUTHORIZED_DATA_JURIDICAL],
  onboardingSteps[JuridicalPersonStep.REGISTER_SHAREHOLDER],
  onboardingSteps[JuridicalPersonStep.REGISTER_BENEFICIARY],
  onboardingSteps[JuridicalPersonStep.INVESTOR_PROFILE],
  onboardingSteps[JuridicalPersonStep.ATTACHED_DOCUMENTS],
];

const buildJuridicalStepperSteps = (flowSteps: JuridicalFlowStep[]) =>
  flowSteps.map((step) => {
    if (Array.isArray(step)) {
      return {
        title: step[0].title,
        steps: step,
      };
    }

    return {
      title: step.title,
      steps: [step],
    };
  });

export const JuridicalStepsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const company = useCompanyStore((state) => state.company);
  const accountType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.accountType,
  );

  const onboardingSteps = useMemo(
    () => buildOnboardingJuridicalSteps(company, accountType),
    [company, accountType],
  );
  const computedFlowSteps = useMemo(
    () => buildJuridicalFlowSteps(onboardingSteps),
    [onboardingSteps],
  );
  const computedSteps = useMemo(
    () => buildJuridicalStepperSteps(computedFlowSteps),
    [computedFlowSteps],
  );
  const [steps, setSteps] = useState<JuridicalStepGroup[]>(computedSteps);
  const [flowSteps, setFlowSteps] = useState<JuridicalFlowStep[]>(computedFlowSteps);
  const [dynamicOnboardingSteps, setDynamicOnboardingSteps] =
    useState<JuridicalOnboardingSteps>(onboardingSteps);

  useEffect(() => {
    setDynamicOnboardingSteps(onboardingSteps);
    setFlowSteps(computedFlowSteps);
    setSteps(computedSteps);
  }, [computedFlowSteps, computedSteps, onboardingSteps]);

  return (
    <JuridicalStepsContext.Provider
      value={{
        onboardingSteps: dynamicOnboardingSteps,
        flowSteps,
        steps,
      }}
    >
      {children}
    </JuridicalStepsContext.Provider>
  );
};

export const useJuridicalSteps = () => {
  const context = useContext(JuridicalStepsContext);

  if (!context) {
    throw new Error(
      "useJuridicalSteps must be used within a JuridicalStepsProvider",
    );
  }

  return context;
};

export const useOptionalJuridicalSteps = () => useContext(JuridicalStepsContext);
