import { GROUP_STEPS_JURIDICAL_PERSON } from "../consts/header-steps";

export const getJuridicalStepperSteps = () => {
  return GROUP_STEPS_JURIDICAL_PERSON.map((step) => {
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
};