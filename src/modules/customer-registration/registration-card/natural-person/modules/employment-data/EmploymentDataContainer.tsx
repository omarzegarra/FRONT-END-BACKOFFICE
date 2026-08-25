"use client";

import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ButtonActions } from "../../../../shared/ButtonActions";
import { useEmploymentData } from "./useEmploymentData";
import { EmploymentStatusCode } from "@global/constants/enums";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";

export const EmploymentDataContainer = () => {
  const {
    control,
    handleSubmit,
    incomeOptionData,
    jobTypeData,
    isValid,
    watchEmploymentStatus,
    errors,
    economicActivity,
    occupationsData,
    professionsData,
  } = useEmploymentData();

  return (
    <>
      <form
        className="w-full flex flex-1 gap-8 items-center justify-between flex-col"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
          <CustomSelectForms
            name="employmentStatus"
            label="Tipo de Trabajo:"
            options={jobTypeData}
            control={control}
            variant="secondary"
            width="100%"
          />
          <CustomMultipleSelect
            control={control}
            name="profession"
            items={professionsData}
            label="Profesión"
            placeholder="--Seleccione--"
            height="h-[50px]"
            isMultiSelect={false}
          />

          <CustomMultipleSelect
            control={control}
            name="occupation"
            items={occupationsData}
            label="Ocupación"
            height="h-[50px]"
            placeholder="--Seleccione--"
            isMultiSelect={false}
          />
          <CustomMultipleSelect
            control={control}
            name="economyActivity"
            items={economicActivity}
            label="Actividad Económica"
            height="h-[50px]"
            placeholder="--Seleccione--"
            isMultiSelect={false}
          />
          <CustomSelectForms
            name="annualSalary"
            label="Ingreso promedio anual aproximado (en soles)"
            options={incomeOptionData}
            control={control}
            variant="secondary"
            width="100%"
          />
          {watchEmploymentStatus === EmploymentStatusCode.DEPENDENT && (
            <>
              <CustomInput
                control={control}
                name="workCenterName"
                label="Nombre del Centro de Trabajo"
                hasValidation
                placeholder="Digite el nombre del centro de trabajo"
                errorMessage={errors?.workCenterName?.message}
                isUpperCase
                width="100%"
                variant="secondary"
              />
              <CustomInput
                control={control}
                name="jobTitle"
                label="Cargo que ocupa"
                placeholder="Digite el cargo que ocupa"
                variant="secondary"
                hasValidation
                errorMessage={errors?.jobTitle?.message}
                width="100%"
                isUpperCase
              />
              <CustomInput
                control={control}
                name="yearsOfService"
                label="Tiempo de Servicio(años)"
                type="number"
                placeholder="Digite el tiempo de servicio"
                hasValidation
                errorMessage={errors?.yearsOfService?.message}
                variant="secondary"
                width="100%"
              />
              <CustomInput
                control={control}
                name="addressJob"
                label="Dirección Laboral (Opcional)"
                hasValidation
                isUpperCase
                placeholder="Digite la dirección laboral"
                errorMessage={errors?.addressJob?.message}
                variant="secondary"
                width="100%"
              />
            </>
          )}
        </div>
        <ButtonActions disabled={!isValid} type="submit" />
      </form>
    </>
  );
};
