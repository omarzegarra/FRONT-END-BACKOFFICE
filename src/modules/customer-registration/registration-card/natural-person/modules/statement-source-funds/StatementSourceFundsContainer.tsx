"use client";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { FormTerms } from "@ui/Atoms/FormTerms";
import { useStatementSourceFunds } from "./useStatementSourceFunds";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CompanyType, OriginFunds } from "@global/constants/enums";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomPopover } from "@ui/Atoms/CustomPopover";
import { FormProvider } from "react-hook-form";
import { FileOriginFund } from "./ui/components/FileOriginFund";
import { CustomInputOptionSelector } from "@ui/Atoms/BooleanOptionSelector/CustomInputOptionSelector";
import { IFileUrlDropzoneProps } from "./interface/file-url-dropzone.interface";
import { FileExceptionFile } from "./ui/components/FileExceptionFile";
import { useEffect } from "react";

export const StatementSourceFundsContainer = () => {
  const {
    control,
    labelButton,
    originFundsData,
    handleSubmit,
    isPending,
    watchOriginFunds,
    companyCode,
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
    formSourceOfFunds,
    actionType,
    watchRegisterOtherCompany,
    watchException,
    watchTypeException,
    watchFilesDonation,
    watchFilesSuccession,
    watchFilesSaleProperty,
    handleDeleteFileSourceFunds,
    isCompleted,
  } = useStatementSourceFunds();


  
  useEffect(() => {
    if (companyCode === CompanyType.SAB) {
      formSourceOfFunds.setValue("hasRUT", "1");
    }
  }, [companyCode, formSourceOfFunds]);


  return (
    <FormProvider {...formSourceOfFunds}>
      {/* <AlertMessage /> */}
      <form
        className="w-full flex flex-1 gap-8 items-center justify-between flex-col mt-5"
        onSubmit={handleSubmit}
      >
        <div className="lg:max-w-[900px] w-full mx-auto space-y-8">
          <FormTerms
            control={control}
            rounded={false}
            className="max-w-[500px] text-xs mx-auto"
            label="Declaro que el origen de los fondos depositados hoy, así como los que se depositen y acrediten en el futuro, provienen de las siguientes fuentes:"
            name="policyTerms"
          />

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row">
            <div className="w-full flex flex-col lg:w-[270px]">
              <label
                className="text-xs text-blue-400 font-normal pb-[7px] leading-none"
                style={{ lineHeight: "inherit" }}
              >
                ¿Cuál es el origen de tus fondos?
              </label>
              <CustomMultipleSelect
                name="originFunds"
                items={originFundsData}
                placeholder="--Seleccione--"
                height="h-[50px]"
                control={control}
                hasSelectAll
                handleFetchDelete={handleDeleteFileSourceFunds}
              />
            </div>
            {companyCode === CompanyType.SAB && (
              <div className="w-full relative lg:w-[270px]">
                <CustomSelectForms
                  control={control}
                  name="typeProfile"
                  label="¿Cuál es su perfil de riesgo?"
                  variant="secondary"
                  options={rixProfileData}
                  width="100%"
                  isLoading={isFetchingRixProfile}
                />
                <CustomPopover
                  classNameButton="absolute z-10 top-0 left-44"
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                  transformOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                >
                  <h6 className="text-sm font-bold">Agresivo: </h6>
                  <p className="text-xs font-normal">
                    Busca altos rendimientos y está dispuesto a asumir mayores
                    riesgos, incluso posibles pérdidas, para aprovechar
                    oportunidades de crecimiento. Ideal si tiene un enfoque a
                    largo plazo.
                  </p>
                  <h6 className="text-sm font-bold mt-5">Moderado: </h6>
                  <p className="text-xs font-normal">
                    Busca un balance entre riesgo y rentabilidad. Acepta cierta
                    volatilidad y posibles pérdidas limitadas a cambio de
                    mayores ganancias.
                  </p>
                  <h6 className="text-sm font-bold mt-5">Conservador: </h6>
                  <p className="text-xs font-normal">
                    Priorizas la seguridad de tu dinero sobre la rentabilidad.
                    Prefieres inversiones más estables con menor riesgo, aunque
                    con rendimientos más bajos.
                  </p>
                </CustomPopover>
              </div>
            )}
            {companyCode === CompanyType.SAB && (
              <div className="w-full flex flex-col lg:w-[270px]">
                <label
                  className="text-xs text-blue-400 font-normal pb-[7px]"
                  style={{ lineHeight: "inherit" }}
                >
                  Tipo de operaciones a realizar
                </label>
                <CustomMultipleSelect
                  name="typeOperation"
                  items={typeOperationData}
                  placeholder="--Seleccione--"
                  height="h-[50px]"
                  control={control}
                  isLoading={isFetchingTypeOperation}
                  hasSelectAll
                  selectAllByDefault
                />
              </div>
            )}
          </div>
          {watchOriginFunds.includes(OriginFunds.OTHERS) && (
            <div className="w-full lg:max-w-[281px] lg:mx-auto">
              <CustomInput
                name="otherOption"
                label="Especificar otro origen de fondos"
                control={control}
                variant="secondary"
                width="100%"
                hasValidation
                isUpperCase
              />
            </div>
          )}
          <div className="flex flex-col lg:flex-row lg:justify-center lg:flex-wrap gap-10">
            {watchOriginFunds.includes(
              OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE
            ) && (
              <FileOriginFund
                name="successionFile"
                label="Archivo de Sucesión - Anticipo de legítima"
                classNameContainer="w-full lg:w-[400px]"
                files={watchFilesSuccession as IFileUrlDropzoneProps[]}
                typeFileSource="OF_SUCESION"
              />
            )}
            {watchOriginFunds.includes(
              OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY
            ) && (
              <FileOriginFund
                name="salePropertyFile"
                label="Archivo de Venta de bienes muebles/inmuebles"
                classNameContainer="w-full lg:w-[400px]"
                files={watchFilesSaleProperty as IFileUrlDropzoneProps[]}
                typeFileSource="OF_VENTA_INMUEBLE"
              />
            )}
            {watchOriginFunds.includes(OriginFunds.DONATION) && (
              <FileOriginFund
                name="donationFile"
                label="Archivo de Donación"
                classNameContainer="w-full lg:w-[400px]"
                files={watchFilesDonation as IFileUrlDropzoneProps[]}
                typeFileSource="OF_DONACION"
              />
            )}
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-10 w-full flex-wrap">
            {companyCode !== CompanyType.SAB && companyCode !== CompanyType.ST && (<CustomInputOptionSelector
              control={control}
              name="hasRUT"
              label="¿Desea agregar información RUT?"
              className="text-xs"
              disabled={companyCode === CompanyType.SAB || companyCode === CompanyType.ST}
            />)}
            {(!isCompleted || actionType === "register") && (
              <CustomInputOptionSelector
                control={control}
                name="registerOtherCompany"
                label="¿Desea registrar otra empresa?"
                className="text-xs"
              />
            )}
            {watchRegisterOtherCompany === "0" && (
              <>
                <div className="w-full md:w-[270px] shrink-0">
                  <CustomSelectForms
                    control={control}
                    name="typeSignature"
                    options={[
                      { value: "V", label: "Firma Electrónica" },
                      { value: "M", label: "Firma Manual" },
                    ]}
                    label="Tipo de Firma"
                    variant="secondary"
                    width="100%"
                    disabled={
                      watchException === "1" && watchTypeException === "1"
                    }
                  />
                </div>
                <CustomInputOptionSelector
                  control={control}
                  name="exception"
                  label="¿Solicitar excepción?"
                  className="text-xs w-[180px]"
                />
                {watchException === "1" && (
                  <CustomSelectForms
                    control={control}
                    name="typeException"
                    options={[
                      { value: "1", label: "Firma" },
                      { value: "2", label: "Otros" },
                    ]}
                    label="Motivo de Excepción"
                    variant="secondary"
                    width="100%"
                    containerClassName="w-full md:w-[270px] shrink-0"
                  />
                )}
                {watchTypeException === "2" && (
                  <CustomInput
                    control={control}
                    name="otherException"
                    label="Especifique excepción"
                    placeholder="Ingrese el tipo de excepción"
                    variant="secondary"
                    classNameContainer="w-full md:w-[270px] shrink-0"
                    width="100%"
                    isUpperCase
                    maxLength={400}
                  />
                )}
              </>
            )}
          </div>
          {watchException === "1" && (
            <FileExceptionFile
              label="Archivo de Excepción"
              name="fileException"
              company={companyCode}
              classNameContainer="w-full lg:w-[400px] lg:mx-auto"
            />
          )}
        </div>
        <ButtonActions disabled={!isPending} type="submit" labelButton={labelButton}/>
      </form>
    </FormProvider>
  );
};
