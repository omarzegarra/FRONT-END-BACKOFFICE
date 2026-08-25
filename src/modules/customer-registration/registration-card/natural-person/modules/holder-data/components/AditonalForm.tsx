"use client";
import { useAditionalData } from "../hooks/useAditionalData";
import { HeaderAditionalData } from "./HeaderAditionalData";
import { BeneficiaryBox } from "./BeneficiaryBox";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { CompanyType, CountryCode } from "@global/constants/enums";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useGeneralData } from "../hooks/useGeneralData";

export const AditonalForm = () => {
  const {
    control,
    errors,
    handleSubmit,
    isValid,
    onSubmit,
    watchBeneficiary,
    watch,
    genresData,
    statusCivilData,
    countriesData,
    dataDocuments,
    getReniecData,
    isFetchingDocumentReniec,
    watchMaritalStatus,
    getReniecDataSpouse,
    loadingReniecSpouse,
    loadingReniecBeneficiary,
    watchTinIndicator,
    watchTinNumber,
    isValidTin,
    company,
    dataDocumentsFilter,
    dataTypesRelationships,
    isPendingDataSunatByRuc,
    loadingReniecFamiliarVinculation,
    getReniecDataVinculation,
    loadingSunatJuridicalVinculation,
    getSunatDataVinculation,
    dataTypesVinculationPj,
    getValuesAdditional
  } = useAditionalData();

  const {countryId} = useGeneralData();

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <HeaderAditionalData
          control={control}
          genresData={genresData}
          statusCivilData={statusCivilData}
          countriesData={countriesData}
          errors={errors}
          watchMaritalStatus={watchMaritalStatus}
          watch={watch}
          getDataReniec={getReniecDataSpouse}
          loadingReniec={loadingReniecSpouse}
          documentTypeData={dataDocuments}
          dataDocuments={dataDocumentsFilter}
          dataTypesRelationships={dataTypesRelationships}
          isPendingDataSunatByRuc={isPendingDataSunatByRuc}
          isFetchingDocumentReniec={isFetchingDocumentReniec}
          loadingReniecFamiliarVinculation={loadingReniecFamiliarVinculation}
          getReniecData={getReniecDataVinculation}
          loadingSunatJuridicalVinculation={loadingSunatJuridicalVinculation}
          getSunatData={getSunatDataVinculation}
          dataTypesVinculationPj={dataTypesVinculationPj}
        />
        {watchBeneficiary === "T" && (
          <BeneficiaryBox
            control={control}
            errors={errors}
            watch={watch}
            documentTypeData={dataDocuments}
            getDataReniec={getReniecData}
            loadingReniec={loadingReniecBeneficiary}
          />
        )}
        {(countryId !== CountryCode.PERU &&
          countryId !== "" && company === CompanyType.SAF) && (
            <div className="space-y-6 mt-9">
              <h3 className="modal-title text-center">Declaración Residencia Fiscal</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-4 gap-x-9">
                <CustomInput
                  control={control}
                  name="tinNumber"
                  placeholder="Número de identificación fiscal"
                  label="TIN (Número de identificación del contribuyente en el país de su residencia)"
                  variant="secondary"
                  errorMessage={errors?.tinNumber?.message}
                  width="100%"
                  type="number"
                  disabled={!!watchTinIndicator}
                  hasValidation
                />
                <CustomSelectForms
                  control={control}
                  name="tinIndicator"
                  label="Si no cuenta con un TIN, indique el motivo correspondiente:"
                  options={[
                    { value: "0", label: "El país no emite TIN" },
                    {
                      value: "1",
                      label:
                        "El titular de la cuenta está imposibilitado para obtener un TIN",
                    },
                    {
                      value: "2",
                      label:
                        "El país no exige que una Institución recolecte e informe el TIN",
                    },
                  ]}
                  variant="secondary"
                  width="100%"
                  disabled={!!watchTinNumber}
                  disabledDefaultValue={false}
                />
                {watchTinIndicator === "1" && (
                  <CustomInput
                    control={control}
                    name="tinDescription"
                    placeholder="Indique el motivo"
                    label="Indique el motivo"
                    variant="secondary"
                    errorMessage={errors?.tinDescription?.message}
                    hasValidation
                    width="100%"
                    isUpperCase
                  />
                )}
              </div>
            </div>
          )}
        <ButtonActions
          containerClassName="mt-[120px]"
          disabled={false}
          type="submit"
        />
      </form>
    </>
  );
};
