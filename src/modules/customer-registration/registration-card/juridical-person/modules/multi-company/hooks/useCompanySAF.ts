import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  MultiCompanyFormSchemaSaf,
  multiCompanySchemaSaf,
} from "../schemas/saf.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQuestionOptionsInvestorProfile } from "modules/customer-registration/hooks/customer-registration/useQuestionOptionsInvestorProfile";
import { ACCOUNT_TYPES_SAF } from "modules/customer-registration/consts/mocks";
import { selectCatalogFormatDataSAF } from "modules/customer-registration/adapter/customer-registration.adapter";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useCorilLinkData } from "modules/customer-registration/hooks/customer-registration/useCorilLinkData";
import { CompanyType } from "@global/constants/enums";
import { useGetOfficersExtraData } from "modules/customer-registration/registration-card/natural-person/modules/extra-card-data/hooks/useGetOfficersExtraData";
import { useMultiCompanyInvestmentStore } from "../store/useMultiCompanyInvestmentStore";
import { useRegisterMultiCompany } from "./useRegisterMultiCompany";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { toast } from "react-toastify";
import { formatRegisterMultiCompanySAFBody } from "../adapters/format-register-multicompany";
import { useMutation } from "@tanstack/react-query";
import { getJuridicalCustomerData } from "modules/customer-registration/services/jurical-person.service";
import { mapJuridicalDataResponseToSchemas } from "modules/customer-registration/adapter/customer-registration/juridical-data.adapter";
import { useShareholderData } from "../../shareholder-data/store/useShareholderData";
import { useBeneficiaryDataStore } from "../../beneficiary-data-juridical/store/useBeneficiaryDataStore";
import { useLoaderStore } from "@global/store/loader/useLoader";


export const useCompanySAF = () => {
  const { saf, setValuesSAF, setCompleted } = useMultiCompanyInvestmentStore();
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const userCode = useAuthStore((state) => state.code);
  const userName = useAuthStore((state) => state.user);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const setShareholderNaturalData = useShareholderData(
    (state) => state.setInitialValuesNatural,
  );
  const setShareholderJuridicalData = useShareholderData(
    (state) => state.setInitialValuesJuridical,
  );
  const shareholdersNatural = useShareholderData(
    (state) => state.initialValuesNatural,
  );
  const shareholdersJuridical = useShareholderData(
    (state) => state.initialValuesJuridical,
  );
  const setBeneficiaryData = useBeneficiaryDataStore(
    (state) => state.setInitialValues,
  );
  const beneficiaries = useBeneficiaryDataStore((state) => state.initialValues);

  const form = useForm<MultiCompanyFormSchemaSaf>({
    mode: "all",
    resolver: yupResolver(multiCompanySchemaSaf),
    defaultValues: saf,
  });

  const { nextStep, backStep } = useSteps();
  const { onRegisterMultiCompany, isPendingRegisterMultiCompany } =
    useRegisterMultiCompany();

  const { data: corilLinkData = [], isFetching: isFetchingCorilLink } =
    useCorilLinkData(CompanyType.SAF);

  const { dataOffices, isFetchingOfficers } = useGetOfficersExtraData(
    CompanyType.SAF,
  );

  const productTypeWatch = form.watch("typeProduct");
  const hasVinculationWithCorilSafWatch = form.watch(
    "hasVinculationWithCorilSaf",
  );

  const { dataInvestoProfile = [], isFetchingInvestorProfile } =
    useQuestionOptionsInvestorProfile("2");

  const { mutate: fetchRecovery } = useMutation({
    mutationFn: () =>
      getJuridicalCustomerData({
        codCliente: customerCode,
        codEmpresa: CompanyType.SAF,
        faseRegistro: "*",
      }),
    onMutate: () => setLoader(true),
    onSettled: () => setLoader(false),
    onSuccess: (res) => {
      const response = res.data;
      if (!response) return;

      const sorted = [...(response.perfilInversionista ?? [])].sort(
        (a, b) => Number(a.idPregunta) - Number(b.idPregunta),
      );

      const inv = response.datosCuenta?.fondosInversion ?? "0";
      const mut = response.datosCuenta?.fondosMutos ?? "0";
      const typeProduct =
        inv === "1" && mut === "0" ? "1" :
        inv === "0" && mut === "1" ? "2" :
        inv === "1" && mut === "1" ? "3" : "";

      const hasVinculacion = response.datosCuenta?.vinculacion === "1";
      form.reset({
        typeProduct,
        hasVinculationWithCorilSaf: hasVinculacion ? "1" : "0",
        vinculationWithCorilSaf: hasVinculacion ? (response.datosCuenta?.tipoVinculacion ?? "") : "",
        promoter: response.datosCuenta?.funcionario ?? "",
        knowledgeAboutStockMarket: sorted[0]?.idRespuesta ?? "",
        investorExperienceLevel: sorted[1]?.idRespuesta ?? "",
        liquidityImportance: sorted[2]?.idRespuesta ?? "",
        investmentPercentageOfNetWorth: sorted[3]?.idRespuesta ?? "",
        riskTolerance: sorted[4]?.idRespuesta ?? "",
        investmentHorizon: sorted[5]?.idRespuesta ?? "",
      });

      const mapped = mapJuridicalDataResponseToSchemas(response);

      setShareholderNaturalData(
        mapped.shareholders.shareholderNatural.map((data, index) => ({
          id: `shareholder-natural-${index + 1}`,
          status: "saved",
          type: "natural",
          data: { ...data, company: CompanyType.SAF },
        })),
      );
      setShareholderJuridicalData(
        mapped.shareholders.shareholderJuridical.map((data, index) => ({
          id: `shareholder-juridical-${index + 1}`,
          status: "saved",
          type: "juridical",
          data: { ...data, company: CompanyType.SAF },
        })),
      );
      setBeneficiaryData(
        mapped.beneficiaries.map((data, index) => ({
          id: `beneficiary-${index + 1}`,
          status: "saved",
          data: { ...data, company: CompanyType.SAF },
        })),
      );
    },
  });

  useEffect(() => {
    if (customerCode) fetchRecovery();
  }, [customerCode]);

  const onSubmit = async (data: MultiCompanyFormSchemaSaf) => {
    const body = formatRegisterMultiCompanySAFBody({
      data,
      investorProfileQuestions: dataInvestoProfile,
      customerCode,
      userCode,
      userName,
      shareholdersNatural,
      shareholdersJuridical,
      beneficiaries,
    });

    try {
      const response = await onRegisterMultiCompany(body);

      toast.success(response.message);
      setValuesSAF(data);
      setCompleted(true);
      nextStep();
    } catch (error) {
      toast.error(error?.message || "Error al registrar multiempresa SAF");
    }
  };

  return {
    form,
    questionOptionsData: dataInvestoProfile,
    isFetchingQuestionOptions: isFetchingInvestorProfile,
    dataPersonSAF: selectCatalogFormatDataSAF(ACCOUNT_TYPES_SAF),
    handleSubmit: form.handleSubmit(onSubmit),
    productTypeWatch,
    hasVinculationWithCorilSafWatch,
    isFetchingCorilLink,
    isFetchingOfficers,
    corilLinkData,
    dataOffices,
    backStep,
    isPendingRegisterMultiCompany,
  };
};
