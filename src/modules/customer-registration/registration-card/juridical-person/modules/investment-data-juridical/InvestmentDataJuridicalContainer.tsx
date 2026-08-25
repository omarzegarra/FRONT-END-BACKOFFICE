"use client";

import { FormProvider } from "react-hook-form";
import { CustomCheckboxController } from "@ui/Atoms/CustomCheckboxController/CustomCheckboxController";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomAlertMessage } from "@ui/Atoms/CustomAlertMessage/CustomAlertMessage";
import { CONFIRMATION_CHOICES } from "modules/customer-registration/consts/mocks";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { InvestmentDataPopover } from "./components/InvestmentDataPopover/InvestmentDataPopover";
import { BankingDataContainer } from "./components/bankingData/BankingDataContainer";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useInvestmentDataJuridical } from "./hooks/useInvestmentDataJuridical";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { Typography } from "@mui/material";
import { CompanyType } from "@global/constants/enums";
import { MultiCompanyModal } from "./components/multi-company-modal/MultiCompanyModal";

export const InvestmentDataJuridicalContainer = () => {
  const {
    form,
    handleSubmit,
    watchOthers,
    fieldsFunds,
    dataOperationTypes,
    company,
    handleAddOtherCompany,
    modalMultiCompany,
    availableCompanies,
    hasCavali,
  } = useInvestmentDataJuridical();

  return (
    <main className="w-full">
      <FormProvider {...form}>
        <form className="w-full space-y-8" onSubmit={handleSubmit}>
          <BankingDataContainer />
          <section className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl p-4">
            <header className="space-y-1">
              <h2 className="text-lg font-medium">
                Declaración origen de los fondos
              </h2>
              <p className="text-sm">¿Cuál es el origen de tus fondos?</p>
            </header>

            <MultiCompanyModal
              open={modalMultiCompany.open}
              onClose={modalMultiCompany.closeModal}
              companies={availableCompanies ?? []}
              onConfirm={handleAddOtherCompany}
              onContinue={handleSubmit}
            />

            <div className="flex items-center flex-wrap gap-5">
              {fieldsFunds.map((item) => (
                <CustomCheckboxController
                  key={item.label}
                  control={form.control}
                  name={item.name}
                  fillCheckbox="#1164e7"
                  label={item.label}
                  className="border border-blue-200 text-blue-200 px-4 py-2 rounded-md flex items-center justify-center w-fit"
                />
              ))}
            </div>

            {watchOthers && (
              <CustomInput
                label="Otro origen de fondo"
                control={form.control}
                name="otherOriginFunds"
                variant="secondary"
                hasValidation
                width="100%"
                classNameContainer="md:max-w-[300px]"
                placeholder="Digite el origen de los fondos"
                isUpperCase
              />
            )}

            <CustomAlertMessage
              message="Algunas opciones requieren documentación de sustento, que podrás adjuntar más adelante."
              classNameContainer="w-full max-w-auto md:text-sm"
            />

            <CustomCheckboxController
              control={form.control}
              name="declarationOriginFunds"
              fillCheckbox="#1164e7"
              label={
                company === CompanyType.ST
                  ? "Declaro que el origen de los fondos depositados, así como los que se depositen y acrediten en el futuro, provienen de dichas fuentes."
                  : "Declaro que el origen de los fondos depositados hoy, así como los que se depositen y acrediten en el futuro, provienen de dichas fuentes."
              }
            />

            {company === CompanyType.SAB && (
              <div className="space-y-3 max-w-[300px]">
                <h2 className="text-lg font-medium">Operaciones a realizar</h2>

                <div className="space-y-2">
                  <Typography variant="body2">
                    Tipo de operaciones a realizar
                  </Typography>
                  <CustomMultipleSelect
                    name="operations"
                    control={form.control}
                    hasSelectAll
                    items={dataOperationTypes}
                    placeholder="-- Selecione --"
                    height="h-[50px]"
                  />
                </div>
              </div>
            )}

            {company === CompanyType.SAF && !hasCavali && (
              <div className="space-y-1">
                <h2 className="text-lg font-medium">RUT</h2>

                <RadioGroupForm
                  name="confirmationRut"
                  control={form.control}
                  options={CONFIRMATION_CHOICES}
                  label="¿Desea agregar información RUT?"
                  popoverElement={<InvestmentDataPopover />}
                />
              </div>
            )}
          </section>

          <ButtonActions
            disabled={!form.formState.isValid}
            type="button"
            onSubmit={availableCompanies?.length ? modalMultiCompany.openModal : handleSubmit}
          />
        </form>
      </FormProvider>
    </main>
  );
};
