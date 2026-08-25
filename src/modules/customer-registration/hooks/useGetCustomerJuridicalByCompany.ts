import { useLoaderStore } from "@global/store/loader/useLoader";
import { usePreviusStepsRegister } from "./usePreviusStepsRegister";
import { useStoresJuridicalSteps } from "./useStoresJuridicalSteps";
import { useMutation } from "@tanstack/react-query";
import { getCustomerJuridicalDataByCompany, getJuridicalCustomerData } from "../services/jurical-person.service";
import { IJuridicalDataByCompanyRequest, IJuridicalDataRequest } from "../interface/request/juridical-data-request.interface";
import { mapJuridicalDataResponseToSchemas } from "../adapter/customer-registration.adapter";
import { JuridicalPersonStep } from "../consts/enum";
import { CompanyType } from "@global/constants/enums";

const buildAccordionItem = <T>(
  data: T,
  prefix: string,
  index: number,
  extra?: Record<string, unknown>,
) => ({
  id: `${prefix}-${index + 1}`,
  status: "saved",
  data,
  ...extra,
});

const getFieldValue = (
  item: Record<string, unknown>,
  ...keys: string[]
): string => {
  const value = keys
    .map((key) => item[key])
    .find((fieldValue) => fieldValue !== undefined && fieldValue !== null);

  return String(value ?? "");
};

const mapLinkageState = (parientes: unknown[] = []) => {
  const linkageFamily = parientes
    .map((item) => item as Record<string, unknown>)
    .filter((item) => getFieldValue(item, "codTipoPersona", "tipoPersona") === "1")
    .map((item, index) => ({
      id: `family-${
        getFieldValue(item, "numDocumento", "documentNumber") || index
      }-${index}`,
      documentType: getFieldValue(item, "tipoDocumento", "documentType"),
      documentNumber: getFieldValue(item, "numDocumento", "documentNumber"),
      paternalSurname: getFieldValue(
        item,
        "apellidoPaterno",
        "paternalSurname",
      ),
      maternalSurname: getFieldValue(
        item,
        "apellidoMaterno",
        "maternalSurname",
      ),
      names: getFieldValue(item, "nombres", "names"),
      parent: getFieldValue(item, "codParentesco", "parent"),
    }));

  const linkageJuridical = parientes
    .map((item) => item as Record<string, unknown>)
    .filter((item) => getFieldValue(item, "codTipoPersona", "tipoPersona") === "2")
    .map((item, index) => ({
      id: `juridical-${
        getFieldValue(item, "numDocumento", "documentNumber") || index
      }-${index}`,
      documentType: getFieldValue(item, "tipoDocumento", "documentType"),
      documentNumber: getFieldValue(item, "numDocumento", "documentNumber"),
      socialReason: getFieldValue(item, "razonSocial", "socialReason"),
      percentage: Number(getFieldValue(item, "porcentaje", "percentage") || 0),
    }));

  return {
    hasFamilyLinkage: linkageFamily.length > 0,
    hasJuridicalLinkage: linkageJuridical.length > 0,
    linkageFamily,
    linkageJuridical,
  };
};

const withLinkageState = <T extends Record<string, unknown>>(
  mappedItem: T,
  sourceItem?: { parientes?: unknown[] },
) => ({
  ...mappedItem,
  ...mapLinkageState(sourceItem?.parientes ?? []),
});

export const useGetCustomerJuridicalByCompany = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    setCompletedGeneralDataJuridical,
    setCompletedProxyDataJuridical,
    setCompletedShareholder,
    setCompletedBeneficiaryData,
    setCompletedInvestmentData,
    setCompletedMultiCompany,
    setCompletedSourceOfFundsJuridical,

    setGeneralDataJuridical,
    setProxyDataJuridical,
    setShareholderJuridicalData,
    setShareholderNaturalData,
    setBeneficiaryData,
    setInvestmentData,
    setMultipleCompany,
    setSourceOfFundsJuridical,
    resetSourceOfFundsJuridical,
  } = useStoresJuridicalSteps();

  const { mutateAsync: onGetJuridicalPerson,data: juridicalData } = useMutation({
    mutationFn: async (body: IJuridicalDataByCompanyRequest) => {
      if(!body.nroDoc || !body.tipoDoc || !body.codigoEmpresa) return;

      setLoader(true);
      resetSourceOfFundsJuridical();

      try {
        const { data: response, status } = await getCustomerJuridicalDataByCompany(body);

        if (status === 200 && response?.data) {
          const mappedData = mapJuridicalDataResponseToSchemas(response.data);
          const hasMultiCompany =
            response.data.faseActual === JuridicalPersonStep.MULTIPLE_COMPANY;

          const { flagCompletado, ...origenFondos } =
            response.data.origenFondos;

          setGeneralDataJuridical({
            ...mappedData.holderData,
          });
          setCompletedGeneralDataJuridical(
            Boolean(response.data.datosTitular?.flagCompletado),
          );

          setProxyDataJuridical(
            mappedData.proxies.map((item, index) =>
              buildAccordionItem(
                withLinkageState(
                  item,
                  response.data.apoderados?.[index],
                ),
                "proxy",
                index,
              ),
            ),
          );
          setCompletedProxyDataJuridical(mappedData.proxies.length > 0);

          const naturalShareholders = response.data.accionistas?.filter(
            (item) => item.tipoPersona === "1",
          );

          setShareholderNaturalData(
            mappedData.shareholders.shareholderNatural.map((item, index) => ({
              id: `shareholder-natural-${index + 1}`,
              status: "saved",
              type: "natural",
              data: withLinkageState(
                item,
                naturalShareholders?.[index],
              ),
            })),
          );
          const juridicalShareholders = response.data.accionistas?.filter(
            (item) => item.tipoPersona === "2",
          );

          setShareholderJuridicalData(
            mappedData.shareholders.shareholderJuridical.map((item, index) => ({
              id: `shareholder-juridical-${index + 1}`,
              status: "saved",
              type: "juridical",
              data: withLinkageState(item, juridicalShareholders?.[index]),
            })),
          );
          setCompletedShareholder(
            mappedData.shareholders.shareholderNatural.length > 0 ||
              mappedData.shareholders.shareholderJuridical.length > 0,
          );

          const companyCode = mappedData.holderData.company;
          const emptyLinkage = {
            hasFamilyLinkage: false,
            hasJuridicalLinkage: false,
            linkageFamily: [],
            linkageJuridical: [],
          };

          setBeneficiaryData(
            mappedData.beneficiaries.map((item, index) => {
              const beneficiaryData =
                companyCode === CompanyType.ST
                  ? withLinkageState(item, response.data.beneficiarios?.[index])
                  : { ...item, ...emptyLinkage };
              return buildAccordionItem(beneficiaryData, "beneficiary", index);
            }),
          );
          setCompletedBeneficiaryData(mappedData.beneficiaries.length > 0);

          setInvestmentData(mappedData.investorProfile);
          setCompletedInvestmentData(
            Boolean(response.data.datosCuentaBancaria?.length) ||
              Boolean(response.data.origenFondos),
          );

          setSourceOfFundsJuridical({
            ...origenFondos,
            ...mappedData.investorProfile,
          });
          setCompletedSourceOfFundsJuridical(Boolean(flagCompletado));

          setMultipleCompany({
            hasMultiCompany: hasMultiCompany ? "1" : "0",
          });
          setCompletedMultiCompany(hasMultiCompany);
        }

        return {
          status,
          data: response,
        };
      } finally {
        setLoader(false);
      }
    },
  });

  return {
    onGetJuridicalPerson,
    juridicalData
  };
};
