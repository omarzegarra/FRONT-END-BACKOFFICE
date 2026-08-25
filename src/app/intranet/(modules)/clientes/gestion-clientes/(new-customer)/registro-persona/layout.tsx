"use client";

import { BASE_INTRANET } from "@global/constants/enums";
import { ButtonFlowBack } from "modules/customer-registration/components/ButtonFlowBack";
import { HeaderRegistrationCustomer } from "modules/customer-registration/components/HeaderRegistrationCustomer/HeaderRegistrationCustomer";
import { JuridicalStepper } from "modules/customer-registration/components/HeaderRegistrationCustomer/JuridicalStepper";
import { JuridicalPersonStep } from "modules/customer-registration/consts/enum";
import { ONBOARDING_JURIDICAL_PERSON_STEPS } from "modules/customer-registration/consts/onboarding-steps";
import { useStoresJuridicalSteps } from "modules/customer-registration/hooks/useStoresJuridicalSteps";
import { useTypePersonStore } from "modules/customer-registration/registration-card/person-type/store/useTypePersonStore";
import {
  JuridicalStepsProvider,
  useJuridicalSteps,
} from "modules/customer-registration/provider/JuridicalStepsProvider";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useMemo } from "react";

interface Props {
  children: ReactNode;
}

const RegistroPersonaLayoutContent = ({ children }: Props) => {
  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson,
  );
  const { onboardingSteps, steps: juridicalSteps } = useJuridicalSteps();
  const {
    isCompletedGeneralDataJuridical,
    isCompletedAuthorizedData,
    isCompletedShareholder,
    isCompletedBeneficiaryData,
    isCompletedInvestmentData,
  } = useStoresJuridicalSteps();

  const pathName = usePathname();
  const router = useRouter();
  const activeStep = juridicalSteps.findIndex((group) =>
    group.steps.some((s) => s.path === pathName),
  );
  const completedStepsByPath = useMemo(
    () => ({
      [onboardingSteps[JuridicalPersonStep.PERSONAL_DATA_JURIDICAL].path ?? ""]:
        isCompletedGeneralDataJuridical,
      [onboardingSteps[JuridicalPersonStep.AUTHORIZED_DATA_JURIDICAL].path ?? ""]:
        isCompletedAuthorizedData,
      [onboardingSteps[JuridicalPersonStep.REGISTER_SHAREHOLDER].path ?? ""]:
        isCompletedShareholder,
      [onboardingSteps[JuridicalPersonStep.REGISTER_BENEFICIARY].path ?? ""]:
        isCompletedBeneficiaryData,
      [onboardingSteps[JuridicalPersonStep.INVESTOR_PROFILE].path ?? ""]:
        isCompletedInvestmentData,
      [onboardingSteps[JuridicalPersonStep.ATTACHED_DOCUMENTS].path ?? ""]:
        isCompletedInvestmentData,
    }),
    [
      onboardingSteps,
      isCompletedGeneralDataJuridical,
      isCompletedAuthorizedData,
      isCompletedShareholder,
      isCompletedBeneficiaryData,
      isCompletedInvestmentData,
    ],
  );

  const MULTIPLE_COMPANY_PATH =
    onboardingSteps[JuridicalPersonStep.MULTIPLE_COMPANY].path;
  const END_REGISTER_PATH = `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/listo/`;

  return (
    <>
      {typePerson === "2" &&
        pathName !== MULTIPLE_COMPANY_PATH &&
        pathName !== END_REGISTER_PATH && (
          <div className="max-w-4xl w-full mx-auto my-8">
            <JuridicalStepper
              activeStep={activeStep}
              steps={juridicalSteps.map((g, index) => {
                const isCompleted = g.steps.every(
                  (step) => completedStepsByPath[step.path ?? ""] ?? false,
                );

                return {
                  title: g.title,
                  path: g.steps[0].path ?? "",
                  isCompleted,
                  isNavigable: index < activeStep || isCompleted,
                };
              })}
              onStepChange={(path) => router.push(path)}
            />
          </div>
        )}

      <section
        className={`max-w-7xl w-full mx-auto min-h-[calc(100vh-20rem)] ${typePerson === "1" ? "bg-white border-[#D1DDF1] border p-8 rounded-xl" : "bg-transparent"} mt-8 text-[#14205B] flex flex-col gap-8 relative`}
      >
        {typePerson === "1" && (
          <>
            <ButtonFlowBack />
            <HeaderRegistrationCustomer />
          </>
        )}
        {children}
      </section>
    </>
  );
};

const Layout = ({ children }: Props) => {
  return (
    <JuridicalStepsProvider>
      <RegistroPersonaLayoutContent>{children}</RegistroPersonaLayoutContent>
    </JuridicalStepsProvider>
  );
};

export default Layout;
