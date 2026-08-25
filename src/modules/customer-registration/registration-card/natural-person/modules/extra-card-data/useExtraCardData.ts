import { useForm, useWatch } from "react-hook-form";
import { DEFAUTL_VALUES_EXTRA_CARD_DATA } from "./const";
import {
  extraCardDataSchema,
  ExtraCardDataSchema,
} from "./schema/extraCardData.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetCompaniesRegister } from "modules/customer-registration/hooks/useGetCompaniesRegister";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useQuestionOptionsInvestorProfile } from "modules/customer-registration/hooks/customer-registration/useQuestionOptionsInvestorProfile";
import { useGetSourceFundsExtraCard } from "./hooks/useGetSourceFundsExtraCard";
import { useGetOfficersExtraData } from "./hooks/useGetOfficersExtraData";
import { CompanyType } from "@global/constants/enums";
import { selectCatalogFormatDataSAF } from "modules/customer-registration/adapter/customer-registration.adapter";
import { ACCOUNT_TYPES_SAF } from "modules/customer-registration/consts/mocks";
import { useCorilLink } from "modules/customer-registration/hooks/customer-registration/useCorilLink";
import { useRegisterExtraData } from "./hooks/useRegisterExtraData";
import { useEffect } from "react";
import { useStatementSourceFundsStore } from "../statement-source-funds/store/useStatementSourceFundsStore";
import { useCorilLinkData } from "modules/customer-registration/hooks/customer-registration/useCorilLinkData";
import { useExtraCardDataStore } from "../statement-source-funds/store/useExtraCardDataStore";

export const useExtraCardData = () => {
  const company = useCompanyStore((state) => state.company);

 const setInitialValuesSourceFunds = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );
 const inititalValues = useExtraCardDataStore((state) =>state.initialValues);
const setInitialValues=useExtraCardDataStore(
    (state) => state.setInitialValues
  );
  const formExtraCard = useForm<ExtraCardDataSchema>({
    //defaultValues: DEFAUTL_VALUES_EXTRA_CARD_DATA,
    defaultValues: inititalValues,
    mode: "all",
    resolver: yupResolver(extraCardDataSchema),
    context: {
      company
    }
  });

  const { setValue, getValues } = formExtraCard;

  const watchCompany = useWatch({
    control: formExtraCard.control,
    name: "company",
  });
  const watchTypeProduct = useWatch({
    control: formExtraCard.control,
    name: "typeProduct",
  });
  const watchVinculoCorilSAF = useWatch({
    control: formExtraCard.control,
    name: "hasCorilLinkageSAF",
  });
  const watchVinculoCorilSAB = useWatch({
    control: formExtraCard.control,
    name: "hasCorilLinkageSAB",
  });
  const watchVinculoCorilST = useWatch({
    control: formExtraCard.control,
    name: "hasCorilLinkageST",
  });
  const watchException = useWatch({
    control: formExtraCard.control,
    name: "exception",
  });
  const watchTypeException = useWatch({
    control: formExtraCard.control,
    name: "typeException",
  });

const FIELDS_TO_RESET: Array<keyof ExtraCardDataSchema> = [
  "question1",
  "question2",
  "question3",
  "question4",
  "question5",
];

// ✅ Solo productos válidos para SAF
const VALID_SAF_PRODUCTS = [
  ACCOUNT_TYPES_SAF[1].codigo,
  ACCOUNT_TYPES_SAF[2].codigo,
];

console.log(watchCompany)

// ✅ Limpieza automática
  useEffect(() => {
    const isSafValidProduct =
      watchCompany?.includes(CompanyType.SAF) &&
      VALID_SAF_PRODUCTS.includes(watchTypeProduct);

    if (!isSafValidProduct) {
      FIELDS_TO_RESET.forEach((field) => {
        if (getValues(field) !== "") {
          setValue(field, ""); // 🧹 Limpia con RHF
        }
      });
    }
  }, [watchCompany, watchTypeProduct, setValue, getValues]);

  const { data: corilLinkDataSAF = [], isFetching: isFetchingSAFLink } =
  useCorilLinkData(
    watchCompany.includes(CompanyType.SAF) ? CompanyType.SAF : undefined
  );

const { data: corilLinkDataSAB = [], isFetching: isFetchingSABLink } =
  useCorilLinkData(
    watchCompany.includes(CompanyType.SAB) ? CompanyType.SAB : undefined
  );

const { dataCustomerCompanies, isFetchingCustomerCompanies } =
    useGetCompaniesRegister([company, CompanyType.CORFID]);

  const { dataInvestoProfile, isFetchingInvestorProfile } =
    useQuestionOptionsInvestorProfile("1");

  const { dataOffices: dataOfficerSAB, isFetchingOfficers: isFetchingSAB } =
    useGetOfficersExtraData("21");
  const { dataOffices: dataOfficerSAF, isFetchingOfficers: isFetchingSAF } =
    useGetOfficersExtraData("23");
  const { dataOffices: dataOfficerST, isFetchingOfficers: isFetchingST } =
    useGetOfficersExtraData("23");

  const { corilLinkData, isFetchingCorilLink } = useCorilLink();

  const { onRegisterOtherCard } = useRegisterExtraData();

  const {
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
  } = useGetSourceFundsExtraCard();

  const onSubmit = async (data: ExtraCardDataSchema) => {
    //TODO:add exception and typeException in setInitialValuesSourceFunds when the backend is ready
    setInitialValuesSourceFunds({
      typeSignature: data.typeSignature,
    });
    await onRegisterOtherCard(data);
    setInitialValues(data)

  };

  // useEffect(() => {
  //   formExtraCard.reset({
  //     ...DEFAUTL_VALUES_EXTRA_CARD_DATA,
  //     company: [company],
  //   })
  // }, [])
  

  useEffect(() => {
    if (watchException === "1" && watchTypeException === "1") {
      formExtraCard.setValue("typeSignature", "M", {
        shouldValidate: true,
      });
    }
    if (watchException === "0") {
      formExtraCard.setValue("typeException", "", { shouldValidate: true });
      formExtraCard.setValue("otherException", "", { shouldValidate: true });
    }
    if (watchTypeException === "1") {
      formExtraCard.setValue("otherException", "", { shouldValidate: true });
    }
 
  }, [watchException, watchTypeException]);

  
  return {
    onSubmit: formExtraCard.handleSubmit(onSubmit),
    control: formExtraCard.control,
    isValid: formExtraCard.formState.isValid,
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
    dataInvestoProfile,
    isFetchingInvestorProfile,
    watchCompany,
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
    dataOfficerSAB,
    isFetchingSAB,
    dataOfficerSAF,
    isFetchingSAF,
    dataPersonSAF: selectCatalogFormatDataSAF(ACCOUNT_TYPES_SAF),
    corilLinkData,
    isFetchingCorilLink,
    watchVinculoCorilSAF,
    watchVinculoCorilSAB,
    watchVinculoCorilST,
    watchTypeProduct,
    dataOfficerST,
    isFetchingST,
    watchException,
    watchTypeException,
    company,
    formExtraCard,
    corilLinkDataSAF,
    corilLinkDataSAB
  };
};
