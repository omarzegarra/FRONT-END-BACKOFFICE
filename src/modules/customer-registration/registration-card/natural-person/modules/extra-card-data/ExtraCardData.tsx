"use client";

import { CompanyTypesContainer } from "modules/customer-registration/registration-card/company-type/CompanyTypesContainer";
import { useExtraCardData } from "./useExtraCardData";
import { CompanyType } from "@global/constants/enums";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomPopover } from "@ui/Atoms/CustomPopover";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomInputOptionSelector } from "@ui/Atoms/BooleanOptionSelector/CustomInputOptionSelector";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { CardPersonType } from "modules/customer-registration/registration-card/person-type/components/CardPersonType";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { FileExceptionFile } from "../statement-source-funds/ui/components/FileExceptionFile";
import { FormProvider } from "react-hook-form";
import { useEffect } from "react";
import { useStatementSourceFundsStore } from "../statement-source-funds/store/useStatementSourceFundsStore";
import { useCorilLinkData } from "modules/customer-registration/hooks/customer-registration/useCorilLinkData";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { ACCOUNT_TYPES_SAF } from "modules/customer-registration/consts/mocks";


export const ExtraCardData = () => {
  const {
    control,
    isValid,
    onSubmit,
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
    watchCompany,
    dataInvestoProfile,
    isFetchingInvestorProfile,
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
    dataOfficerSAB,
    isFetchingSAB,
    dataOfficerSAF,
    isFetchingSAF,
    dataPersonSAF,
    corilLinkData,
    isFetchingCorilLink,
    watchVinculoCorilSAF,
    watchVinculoCorilSAB,
    watchVinculoCorilST,
    dataOfficerST,
    isFetchingST,
    watchException,
    watchTypeException,
    company,
    formExtraCard,
    corilLinkDataSAF,
    corilLinkDataSAB,
    watchTypeProduct
  } = useExtraCardData();


  const setInitialValuesSourceFunds = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );

 useEffect(() => {
    // Si SAB está incluido en el registro multiempresa O si la empresa actual es SAB, habilitar RUT
    if (watchCompany.includes(CompanyType.SAB) || company === CompanyType.SAB) {
      setInitialValuesSourceFunds({ hasRUT: "1" });
    } else {
      setInitialValuesSourceFunds({ hasRUT: "0" });
    }
  }, [watchCompany, company, setInitialValuesSourceFunds]);


  return (
    <FormProvider {...formExtraCard}>
      <form onSubmit={onSubmit} className="flex flex-col gap-12 mt-8">
        <h1 className="text-blue-400 font-bold text-3xl text-center">
          Registro en otras empresas
        </h1>
        {isFetchingCustomerCompanies ? (
          <div className="w-full !h-72 animate-pulse bg-gray-200" />
        ) : (
          <CompanyTypesContainer
            control={control}
            name="company"
            dataCustomerCompanies={dataCustomerCompanies}
            isMultiSelect
            classNameBoxCard="outline outline-gray-100"
            classNameContainer="xl:grid-cols-3"
          />
        )}
        {watchCompany.includes(CompanyType.SAF) && (
          <div className="space-y-10">
            <h2 className="text-blue-400 font-medium text-xl text-center">
              GRUPO CORIL SOCIEDAD ADMINISTRADORA DE FONDOS S.A.
            </h2>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <CardPersonType
                name="typeProduct"
                personType={dataPersonSAF}
                control={control}
                type="product"
                disabledValidation
              />
            </div>
            <div className="space-y-10">
              <CustomInputOptionSelector
                control={control}
                name="hasCorilLinkageSAF"
                label="¿Tiene alguna vinculación con Grupo Coril SAF?"
                className="text-xs"
              />
              {watchVinculoCorilSAF === "1" && (
                <CustomSelectForms
                  control={control}
                  name="typeCorilLinkageSAF"
                  label="Indique su vinculación"
                  variant="secondary"
                  options={corilLinkDataSAF}
                  width="100%"
                  isLoading={isFetchingCorilLink}
                />
              )}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
              {(watchTypeProduct === ACCOUNT_TYPES_SAF[0].codigo || watchTypeProduct === "") ? (
                <>
                  {/* {Array.from({ length: 5 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="animate-pulse flex flex-col gap-y-2"
                    >
                      <span className="h-2 bg-gray-200 rounded" />
                      <div className="h-10 bg-gray-200 rounded" />
                    </div>
                  ))} */}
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
            <CustomMultipleSelect
              classNameContainer="bg-white"
              control={control}
              name="promoter"
              height="h-[50px]"
              items={dataOfficerSAF}
              isMultiSelect={false}
              placeholder="--Seleccione--"
              label="Seleccione Promotor:"
              isLoading={isFetchingSAF}
            />
          </div>
        )}
        {watchCompany.includes(CompanyType.SAB) && (
          <div className="space-y-10">
            <h2 className="text-blue-400 font-medium text-xl text-center">
              GRUPO CORIL SOCIEDAD AGENTE DE BOLSA S.A.
            </h2>
            <div className="space-y-5">
              <CustomInputOptionSelector
                control={control}
                name="hasCorilLinkageSAB"
                label="¿Tiene alguna vinculación con Grupo Coril SAB?"
                className="text-xs"
              />
              {watchVinculoCorilSAB === "1" && (
                <CustomSelectForms
                  control={control}
                  name="typeCorilLinkageSAB"
                  label="Indique su vinculación"
                  variant="secondary"
                  options={corilLinkDataSAB}
                  width="100%"
                  isLoading={isFetchingCorilLink}
                />
              )}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 w-full lg:grid-cols-3">
              <div className="w-full relative">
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
              <div className="w-full flex flex-col">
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
              <CustomMultipleSelect
                classNameContainer="bg-white"
                control={control}
                name="officer"
                height="h-[50px]"
                items={dataOfficerSAB}
                isMultiSelect={false}
                placeholder="--Seleccione--"
                label="Seleccione Funcionario:"
                isLoading={isFetchingSAB}
              />
            </div>
          </div>
        )}
        {watchCompany.includes(CompanyType.ST) && (
          <div className="space-y-10">
            <h2 className="text-blue-400 font-medium text-xl text-center">
              GRUPO CORIL SOCIEDAD TITULIZADORA
            </h2>
            <CustomInputOptionSelector
              control={control}
              name="hasCorilLinkageST"
              label="¿Tiene alguna vinculación con Grupo Coril ST?"
              className="text-xs"
            />
            {watchVinculoCorilST === "1" && (
              <CustomSelectForms
                control={control}
                name="typeCorilLinkageST"
                label="Indique su vinculación"
                variant="secondary"
                options={corilLinkData}
                width="100%"
                isLoading={isFetchingCorilLink}
              />
            )}
          </div>
        )}
        <div className="space-y-10">
          <h2 className="text-blue-400 font-medium text-xl text-center">
            DATOS DE LA FICHA
          </h2>
          <div className="flex flex-col md:flex-row md:items-center gap-10 w-full flex-wrap">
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
              />
            )}
          </div>
          {watchException === "1" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {(watchCompany.includes(CompanyType.SAF) ||
                company === CompanyType.SAF) && (
                <FileExceptionFile
                  company={CompanyType.SAF}
                  label="Archivo de Excepción SAF"
                  name="fileExceptionSAF"
                />
              )}
              {(watchCompany.includes(CompanyType.SAB) ||
                company === CompanyType.SAB) && (
                <FileExceptionFile
                  company={CompanyType.SAB}
                  label="Archivo de Excepción SAB"
                  name="fileExceptionSAB"
                />
              )}
              {(watchCompany.includes(CompanyType.ST) ||
                company === CompanyType.ST) && (
                <FileExceptionFile
                  company={CompanyType.ST}
                  label="Archivo de Excepción ST"
                  name="fileExceptionST"
                />
              )}
            </div>
          )}
        </div>
        <ButtonActions type="submit" disabled={!isValid} labelButton="Guardar"/>
      </form>
    </FormProvider>
  );
};
