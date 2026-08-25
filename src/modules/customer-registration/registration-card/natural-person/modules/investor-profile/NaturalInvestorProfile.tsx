"use client";

import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useNaturalInvestorProfile } from "./useNaturalInvestorProfile";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";

export const NaturalInvestorProfile = () => {
  const {
    control,
    dataInvestoProfile,
    handleSubmit,
    isFetchingInvestorProfile,
    isValid,
    onSubmit,
  } = useNaturalInvestorProfile();

  return (
    <form
      className="w-full flex flex-1 gap-8 items-center justify-between flex-col"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
        {isFetchingInvestorProfile ? (
          <>
            {
              Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="animate-pulse flex flex-col gap-y-2">
                  <span className="h-2 bg-gray-200 rounded"/>
                  <div className="h-10 bg-gray-200 rounded"/>
                </div>
              ))
            }
          </>
        ) : (
          <>
            {dataInvestoProfile.map((question) => (
              <CustomSelectForms
                key={question.questionCode}
                name={
                  `question${question.questionCode}` as
                    | "question1"
                    | "question2"
                    | "question3"
                    | "question4"
                    | "question5"
                }
                label={`${question.questionCode}.${question.questionDescription}`}
                options={question.answers}
                control={control}
                variant="secondary"
                containerClassName="flex flex-col justify-between"
                width="100%"
              />
            ))}
          </>
        )}
      </div>
      <ButtonActions disabled={!isValid} />
    </form>
  );
};
