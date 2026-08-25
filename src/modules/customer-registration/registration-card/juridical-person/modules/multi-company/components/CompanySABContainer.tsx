import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { CONFIRMATION_CHOICES } from "modules/customer-registration/consts/mocks";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { FormProvider } from "react-hook-form";
import { useCompanySAB } from "../hooks/useCompanySAB";
import { Typography } from "@mui/material";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";

export const CompanySABContainer = () => {
  const {
    corilLinkData,
    dataOffices,
    form,
    operationsData,
    rixProfileData,
    backStep,
    onSubmit,
    hasVinculationWatch,
    isPendingRegisterMultiCompany,
  } = useCompanySAB();

  return (
    <FormProvider {...form}>
      <form className="w-full space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
        <section className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl pt-4 pb-8 px-4">
          <header className="inline-flex items-center gap-4 w-full">
            <ArrowBackIcon onClick={backStep} className="cursor-pointer" />

            <h1 className="text-lg font-medium">
              Grupo Coril Sociedad Agente de Bolsa S.A
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
            <RadioGroupForm
              name="hasVinculationWithCorilSab"
              control={form.control}
              options={CONFIRMATION_CHOICES}
              label="¿Tiene alguna vinculación con Grupo Coril SAB?"
            />

            {hasVinculationWatch === "1" && (
            <CustomSelectForms
              name="vinculationWithCorilSab"
              control={form.control}
              options={corilLinkData}
              label="Indique su vinculación"
              width="100%"
              variant="secondary"
            />
            )}
          </div>

          <CustomSelectForms
            name="officer"
            control={form.control}
            options={dataOffices}
            label="Seleccione funcionario"
            width="100%"
            variant="secondary"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4">
            <CustomSelectForms
              name="riskProfile"
              control={form.control}
              options={rixProfileData}
              label="¿Cuál es su perfil de riesgo?"
              variant="secondary"
              width="100%"
            />

            <div className="space-y-2">
              <Typography variant="body2">
                Tipo de operaciones a realizar
              </Typography>
              <CustomMultipleSelect
                name="operations"
                control={form.control}
                hasSelectAll
                items={operationsData}
                placeholder="-- Selecione --"
                height="h-[50px]"
              />
            </div>
          </div>
        </section>

        <ButtonActions disabled={!form.formState.isValid || isPendingRegisterMultiCompany} />
      </form>
    </FormProvider>
  );
};
