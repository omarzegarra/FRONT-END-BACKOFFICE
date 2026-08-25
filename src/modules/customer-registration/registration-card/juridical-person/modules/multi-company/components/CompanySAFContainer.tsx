"use client";

import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { CONFIRMATION_CHOICES } from "modules/customer-registration/consts/mocks";
import { CardPersonType } from "modules/customer-registration/registration-card/person-type/components/CardPersonType";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import { useCompanySAF } from "../hooks/useCompanySAF";
import { MultiCompanySafBeneficiariesSection } from "./MultiCompanySafBeneficiariesSection";
import { MultiCompanySafShareholdersSection } from "./MultiCompanySafShareholdersSection";

export const CompanySAFContainer = () => {
  const [hasEditingShareholder, setHasEditingShareholder] = useState(false);
  const [hasEditingBeneficiary, setHasEditingBeneficiary] = useState(false);
  const {
    dataPersonSAF,
    form,
    handleSubmit,
    isFetchingQuestionOptions,
    questionOptionsData,
    productTypeWatch,
    hasVinculationWithCorilSafWatch,
    dataOffices,
    corilLinkData,
    backStep,
    isPendingRegisterMultiCompany,
  } = useCompanySAF();

  return (
    <main className="w-full space-y-8">
      <FormProvider {...form}>
        <section className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl pt-4 pb-8 px-4">
          <header className="inline-flex items-center gap-4 w-full">
            <ArrowBackIcon onClick={backStep} className="cursor-pointer" />

            <h1 className="text-lg font-medium">
              Grupo Coril Sociedad Administradora de Fondos
            </h1>
          </header>

          <form
            id="multi-company-saf-form"
            className="w-full space-y-4"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 py-4">
              <CardPersonType
                name="typeProduct"
                personType={dataPersonSAF}
                control={form.control}
                type="product"
                disabledValidation
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
              <RadioGroupForm
                name="hasVinculationWithCorilSaf"
                control={form.control}
                options={CONFIRMATION_CHOICES}
                label="¿Tiene alguna vinculación con Grupo Coril SAF?"
              />

              {hasVinculationWithCorilSafWatch === "1" && (
                <CustomSelectForms
                  name="vinculationWithCorilSaf"
                  control={form.control}
                  options={corilLinkData}
                  label="Indique su vinculación"
                  width="100%"
                  variant="secondary"
                />
              )}
            </div>

            {(productTypeWatch === "2" || productTypeWatch === "3") && (
              <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-4">
                <CustomSelectForms
                  name="knowledgeAboutStockMarket"
                  label={`${questionOptionsData[0]?.questionCode}.${questionOptionsData[0]?.questionDescription}`}
                  options={questionOptionsData[0]?.answers}
                  control={form.control}
                  variant="secondary"
                  containerClassName="flex flex-col justify-between"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                />

                <CustomSelectForms
                  name="investorExperienceLevel"
                  label={`${questionOptionsData[1]?.questionCode}.${questionOptionsData[1]?.questionDescription}`}
                  options={questionOptionsData[1]?.answers}
                  control={form.control}
                  containerClassName="flex flex-col justify-between"
                  variant="secondary"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                />

                <CustomSelectForms
                  name="liquidityImportance"
                  label={`${questionOptionsData[2]?.questionCode}.${questionOptionsData[2]?.questionDescription}`}
                  options={questionOptionsData[2]?.answers}
                  control={form.control}
                  variant="secondary"
                  containerClassName="flex flex-col justify-between"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                />

                <CustomSelectForms
                  name="investmentPercentageOfNetWorth"
                  label={`${questionOptionsData[3]?.questionCode}.${questionOptionsData[3]?.questionDescription}`}
                  options={questionOptionsData[3]?.answers}
                  control={form.control}
                  variant="secondary"
                  containerClassName="flex flex-col justify-between"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                />

                <CustomSelectForms
                  name="riskTolerance"
                  label={`${questionOptionsData[4]?.questionCode}.${questionOptionsData[4]?.questionDescription}`}
                  options={questionOptionsData[4]?.answers}
                  control={form.control}
                  variant="secondary"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                  containerClassName="flex flex-col justify-between"
                />
                <CustomSelectForms
                  name="investmentHorizon"
                  label={`${questionOptionsData[5]?.questionCode}.${questionOptionsData[5]?.questionDescription}`}
                  options={questionOptionsData[5]?.answers}
                  control={form.control}
                  variant="secondary"
                  width="100%"
                  isLoading={isFetchingQuestionOptions}
                  containerClassName="flex flex-col justify-between"
                />
              </div>
            )}

            <CustomSelectForms
              name="promoter"
              control={form.control}
              options={dataOffices}
              label="Seleccione promotor"
              width="100%"
              variant="secondary"
            />
          </form>

          <MultiCompanySafShareholdersSection
            onEditingChange={setHasEditingShareholder}
          />

          <MultiCompanySafBeneficiariesSection
            onEditingChange={setHasEditingBeneficiary}
          />

          <ButtonActions
            form="multi-company-saf-form"
            disabled={
              !form.formState.isValid ||
              isPendingRegisterMultiCompany ||
              hasEditingShareholder ||
              hasEditingBeneficiary
            }
          />
        </section>
      </FormProvider>
    </main>
  );
};
