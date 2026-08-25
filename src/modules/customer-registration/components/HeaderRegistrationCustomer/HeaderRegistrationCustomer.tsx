"use client";

import { cn } from "@global/utils/mergeClasses";
import { RoutesRegisterCustomer } from "modules/customer-registration/consts/enum";
import {
  GROUP_STEPS_JURIDICAL_PERSON,
  GROUP_STEPS_NATURAL_PERSON,
} from "modules/customer-registration/consts/header-steps";
import {
  ONBOARDING_JURIDICAL_PERSON_STEPS,
  ONBOARDING_NATURAL_PERSON_STEPS,
} from "modules/customer-registration/consts/onboarding-steps";
import { useOptionalJuridicalSteps } from "modules/customer-registration/provider/JuridicalStepsProvider";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useTypePersonStore } from "modules/customer-registration/registration-card/person-type/store/useTypePersonStore";

import { usePathname } from "next/navigation";

export const HeaderRegistrationCustomer = () => {
  const pathName = usePathname();

  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson
  );
  const juridicalStepsContext = useOptionalJuridicalSteps();

  const currentPooledCustomer = usePercentageParticipationStore(
    (state) => state.currentParticipant
  );

  const stepActually =
    typePerson === "1"
      ? Object.values(ONBOARDING_NATURAL_PERSON_STEPS).find(
          (step) => pathName === step.path
        )
      : Object.values(
          juridicalStepsContext?.onboardingSteps ?? ONBOARDING_JURIDICAL_PERSON_STEPS,
        ).find(
          (step) => pathName === step.path
        );

  const flowSteps =
    typePerson === "1"
      ? GROUP_STEPS_NATURAL_PERSON
      : juridicalStepsContext?.flowSteps ?? GROUP_STEPS_JURIDICAL_PERSON;

  const groupStepsCurrent = flowSteps.find(
    (steps) => Array.isArray(steps) && steps.includes(stepActually)
  );

  const paintProgressBar = (index: number) => {
    let currentStep: number;
    if (groupStepsCurrent && Array.isArray(groupStepsCurrent)) {
      const currentGroupIndex = flowSteps.indexOf(groupStepsCurrent);
      currentStep = currentGroupIndex;
      return index < currentStep;
    } else {
      currentStep = flowSteps.indexOf(stepActually);
      return index <= currentStep;
    }
  };

  const getWidthClass = () => {
    if (groupStepsCurrent && Array.isArray(groupStepsCurrent)) {
      const index = groupStepsCurrent.findIndex(
        (steps) => steps === stepActually
      );
      const percentage = ((index + 1) / groupStepsCurrent.length) * 100;
      return `${percentage}%`;
    }
    return "";
  };

  const getTitle = () => {
    if (
      typePerson === "1" &&
      (groupStepsCurrent ||
        pathName === ONBOARDING_NATURAL_PERSON_STEPS.WORK_INFO.path)
    ) {
      if (currentPooledCustomer?.index >= 0) {
        return `del Cliente ${currentPooledCustomer?.index + 1}`;
      }
      return `del Titular`;
    }

    return "";
  };

  if (
    pathName === RoutesRegisterCustomer.LAST_PAGE ||
    pathName === RoutesRegisterCustomer.EXTRA_CARD_PAGE
  )
    return null;

  return (
    <>
      <header className="flex flex-col gap-4 sm:gap-6 sm:items-center justify-center mab-12">
        <h1 className="text-lg font-medium text-center">
          {stepActually?.title || ""} {getTitle()}
        </h1>
        <div className="flex justify-center gap-2 flex-wrap">
          {flowSteps.map((step, index) => {
            return (
              <span
                key={index}
                className={cn(
                  "step-indicator h-2 w-12 sm:w-16 rounded-full relative bg-[#D2E3F6]",
                  {
                    "bg-[#14205B]": paintProgressBar(index),
                  },
                  {
                    "after:block after:absolute after:rounded-full after:top-0 after:left-0 after:z-20 after:h-2 after:bg-[#14205B] after:content-['']":
                      Array.isArray(step),
                  }
                )}
                style={
                  Array.isArray(step) && step.some((s) => s === stepActually)
                    ? {
                        ["--after-width" as any]: getWidthClass(),
                      }
                    : undefined
                }
              ></span>
            );
          })}
        </div>
      </header>
    </>
  );
};
