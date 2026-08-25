"use client";

import { ButtonActions } from "../../../../shared/ButtonActions";
import { useLinkageData } from "./useLinkageData";
import { CustomInputOptionSelector } from "@ui/Atoms/BooleanOptionSelector/CustomInputOptionSelector";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { PublicEntity } from "./components/PublicEntity";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { PopoverPep } from "./components/PopoverPep";
import { PopoverInstitutionalInvestor } from "./components/PopoverInstitutionalInvestor";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { cn } from "@global/utils/mergeClasses";
import { LinkageList } from "./components/LinkageList";

export const LinkageDataContainer = () => {
  const {
    control,
    getValues,
    handleSubmit,
    watch,
    isValid,
    dataDocuments,
    isFetchingDocumentReniec,
    watchisPEP,
    errors,
    watchHasPublicFunctions,
    dataTypesRelationships,
    isPendingDataSunatByRuc,
    typeAccount,
    watchTypeLinkage,
    loadingReniecFamiliarVinculation,
    getReniecData,
    loadingSunatJuridicalVinculation,
    getSunatData,
    dataTypesVinculationPj
  } = useLinkageData();

  return (
    <>
      <form
        className="w-full flex flex-1 gap-8 items-center justify-between flex-col"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full mb-20">
          <CustomPhoneInput
            control={control}
            name="phone"
            label="Nro. de Celular"
            errorMessage={errors?.phone?.message}
          />
          <CustomInput
            control={control}
            name="email"
            label="Email"
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el email"
            errorMessage={errors?.email?.message}
          />
          <CustomInputOptionSelector
            control={control}
            name="hasPublicFunctions"
            label="¿Desempeñó en los 5 últimos años funciones públicas?"
            className="w-full text-xs"
          />
          <CustomInputOptionSelector
            control={control}
            name="isPEP"
            label="¿Eres una persona expuesta políticamente(PEP)?"
            className="w-full text-xs"
            popoverElement={<PopoverPep />}
          />
          {watchisPEP === "1" && (
            <CustomSelectForms
              control={control}
              name="typeLinkage"
              label="Información adicional para PEP"
              options={[
                { value: "1", label: "Por vinculación familiar" },
                {
                  value: "3",
                  label: "Por participación en Persona/ ente jurídico",
                },
                // { value: "3", label: "Ambos" },
              ]}
              width="100%"
            />
          )}
          <CustomInputOptionSelector
            control={control}
            name="isInstitutionalInvestor"
            label="¿Es Ud. inversionista institucional?"
            className="w-full text-xs"
            popoverElement={<PopoverInstitutionalInvestor />}
          />
          {/* {typeAccount.typeAccount === "1" && (
            <CustomInputOptionSelector
              control={control}
              name="hasProxy"
              label="¿Cuenta con apoderado? "
              className="w-full text-xs"
            />
          )} */}
        </div>

        {watchHasPublicFunctions === "1" && (
          <PublicEntity control={control} errors={errors} />
        )}
        {watchisPEP === '1' && watchTypeLinkage !== '' && (
          <div className="w-full rounded-lg border border-[#CBCCCC]">
            <h5 className="text-center font-medium text-[13px] text-blue-400 py-4 bg-[#F7F7F7]">
              TIPO DE VINCULACIÓN
            </h5>
            <div
              className={cn("grid grid-cols-1", {
                "xl:grid-cols-1": watchTypeLinkage === "3",
              })}
            >
              <LinkageList
                control={control}
                errors={errors}
                documentTypeData={dataDocuments}
                dataTypesRelationships={dataTypesRelationships}
                getDataReniec={getReniecData}
                loadingReniec={loadingReniecFamiliarVinculation}recuperar-persona-mancomunado
                getSunatData={getSunatData}
                loadingSunat={loadingSunatJuridicalVinculation}
                dataTypesVinculationPj={dataTypesVinculationPj}
              ></LinkageList>
            </div>
          </div>
        )}

        {/* {watchTypeLinkage && (
          <div className="w-full rounded-lg border border-[#CBCCCC]">
            <h5 className="text-center font-medium text-[13px] text-blue-400 py-4 bg-[#F7F7F7]">
              TIPO DE VINCULACIÓN
            </h5>
            <div className={cn("grid grid-cols-1", {
              "xl:grid-cols-2": watchTypeLinkage === "3"
            })}>
              {(watchTypeLinkage === "1" || watchTypeLinkage === "3") && (
                <LinkageTypesForm
                  errors={errors}
                  documentTypesData={dataDocuments}
                  isLoadingDataReniec={isFetchingDocumentReniec}
                  dataTypesRelationships={dataTypesRelationships}
                  control={control}
                  documentParent={watchDocType}
                />
              )}
              {
                (watchTypeLinkage === "2" || watchTypeLinkage === "3") && (
                  <LinkageTypeJuridicalForm
                    control={control}
                    errors={errors}
                    isPendingDataSunatByRuc={isPendingDataSunatByRuc}
                  />
                )
              }
            </div>
          </div>
        )} */}
        <ButtonActions type="submit" disabled={!isValid} />
      </form>
    </>
  );
};
