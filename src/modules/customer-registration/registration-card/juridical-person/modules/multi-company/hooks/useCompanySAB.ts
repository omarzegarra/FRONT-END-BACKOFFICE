import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useGetListOperationTypes } from "../../investment-data-juridical/hooks/useGetListOperationTypes";
import { useGetListRixProfile } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListRixProfile";
import { CompanyType } from "@global/constants/enums";
import { useCorilLinkData } from "modules/customer-registration/hooks/customer-registration/useCorilLinkData";
import { useGetOfficersExtraData } from "modules/customer-registration/registration-card/natural-person/modules/extra-card-data/hooks/useGetOfficersExtraData";
import { yupResolver } from "@hookform/resolvers/yup";
import { MultiCompanyFormSchemaSab, multiCompanySchemaSab } from "../schemas/sab.schema";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useMultiCompanyInvestmentStore } from "../store/useMultiCompanyInvestmentStore";
import { useRegisterMultiCompany } from "./useRegisterMultiCompany";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { toast } from "react-toastify";
import { formatRegisterMultiCompanySABBody } from "../adapters/format-register-multicompany";
import { useMutation } from "@tanstack/react-query";
import { getJuridicalCustomerData } from "modules/customer-registration/services/jurical-person.service";
import { buildOperationsFromOriginFunds } from "modules/customer-registration/adapter/customer-registration/juridical-data.adapter";
import { useLoaderStore } from "@global/store/loader/useLoader";


export const useCompanySAB = () => {
  const { sab, setValuesSAB, setCompleted } = useMultiCompanyInvestmentStore((state) => state);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const userCode = useAuthStore((state) => state.code);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const form = useForm<MultiCompanyFormSchemaSab>({
    mode: "all",
    resolver: yupResolver(multiCompanySchemaSab),
    defaultValues: sab,
  });

  const { nextStep, backStep } = useSteps();
  const { onRegisterMultiCompany, isPendingRegisterMultiCompany } =
    useRegisterMultiCompany();

  const hasVinculationWatch = form.watch("hasVinculationWithCorilSab");

  const { data: operationsData, isFetching: operationsIsFetching } =
    useGetListOperationTypes();

  const { listRixProfile: rixProfileData } = useGetListRixProfile();

  const { data: corilLinkData = [], isFetching: isFetchingCorilLink } =
    useCorilLinkData(CompanyType.SAB);

  const { dataOffices, isFetchingOfficers } = useGetOfficersExtraData(
    CompanyType.SAB,
  );

  const { mutate: fetchRecovery } = useMutation({
    mutationFn: () =>
      getJuridicalCustomerData({
        codCliente: customerCode,
        codEmpresa: CompanyType.SAB,
        faseRegistro: "*",
      }),
    onMutate: () => setLoader(true),
    onSettled: () => setLoader(false),
    onSuccess: (res) => {
      const response = res.data;
      if (!response) return;

      const sorted = [...(response.perfilInversionista ?? [])];
      const riskAnswer = sorted[0]?.idRespuesta ?? "";

      const hasVinculacion = response.datosCuenta?.vinculacion === "1";
      form.reset({
        hasVinculationWithCorilSab: hasVinculacion ? "1" : "0",
        vinculationWithCorilSab: hasVinculacion ? (response.datosCuenta?.tipoVinculacion ?? "") : "",
        officer: response.datosCuenta?.funcionario ?? "",
        riskProfile: riskAnswer ? `19-${riskAnswer}` : "",
        operations: buildOperationsFromOriginFunds(
          (response.origenFondos as Record<string, unknown>) ?? {},
          CompanyType.SAB,
        ),
      });
    },
  });

  useEffect(() => {
    if (customerCode) fetchRecovery();
  }, [customerCode]);

  const onSubmit = async (data: MultiCompanyFormSchemaSab) => {
    const body = formatRegisterMultiCompanySABBody({
      data,
      operationsData,
      customerCode,
      userCode,
    });

    try {
      const response = await onRegisterMultiCompany(body);

      toast.success(response.message);
      setValuesSAB(data);
      setCompleted(true);
      nextStep();
    } catch (error) {
      toast.error(error?.message || "Error al registrar multiempresa SAB");
    }
  };

  return {
    form,
    operationsData,
    operationsIsFetching,
    rixProfileData,
    corilLinkData,
    isFetchingCorilLink,
    dataOffices,
    isFetchingOfficers,
    backStep,
    onSubmit,
    hasVinculationWatch,
    isPendingRegisterMultiCompany,
  };
};
