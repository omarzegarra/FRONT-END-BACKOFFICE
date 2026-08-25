import { useLoaderStore } from "@global/store/loader/useLoader";
import { usePreviusStepsRegister } from "./usePreviusStepsRegister";
import { useStoresJuridicalSteps } from "./useStoresJuridicalSteps";
import { useMutation } from "@tanstack/react-query";
import { getJuridicalCustomerData } from "../services/jurical-person.service";
import { IJuridicalDataRequest } from "../interface/request/juridical-data-request.interface";
import { mapJuridicalDataResponseToSchemas } from "../adapter/customer-registration.adapter";
import { useRouter } from "next/navigation";
import { ONBOARDING_JURIDICAL_PERSON_STEPS } from "../consts/onboarding-steps";
import { useActionCardStore } from "../store/useActionCardStore";
import { JuridicalPersonStep, RoutesRegisterCustomer } from "../consts/enum";
import { CompanyType } from "@global/constants/enums";
import { useTypeClientStore } from "../registration-card/client-type/store/useTypeClientStore";

const buildAccordionItem = <T,>(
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

const buildCurrentJuridicalSteps = (hasMultiCompany: boolean) =>
  Object.entries(ONBOARDING_JURIDICAL_PERSON_STEPS)
    .filter(([stepKey]) => {
      if (stepKey === JuridicalPersonStep.MULTIPLE_COMPANY) {
        return hasMultiCompany;
      }

      return true;
    })
    .map(([_, value], index) => ({
      id: index + 1,
      path: value.path,
    }));

const getCurrentStepPath = (currentOrder: number, hasMultiCompany: boolean) => {
  const juridicalSteps = buildCurrentJuridicalSteps(hasMultiCompany);
  const fallbackStep = juridicalSteps[juridicalSteps.length - 1];
  const currentStep =
    juridicalSteps.find((item) => item.id === currentOrder) ?? fallbackStep;

  return currentStep?.path;
};

export const useGetGeneralDataJuridicalPerson = () => {
	const router = useRouter();
	const setActionCard = useActionCardStore((state) => state.setActionCard);
	const setTypeClient = useTypeClientStore((state) => state.setInitialState);

	const setLoader = useLoaderStore((state) => state.setLoader);
	const {
		setCompany,
		setCustomerCode,
		setTypePerson,
		setCompletedTypePerson,
		setCorilLinkage,
		setCompletedCorilLinkage,
		setTypeProduct,
		setCompletedTypeProduct,
	} = usePreviusStepsRegister();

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

	const { mutateAsync: onGetJuridicalPerson } = useMutation({
		mutationFn: async (body: IJuridicalDataRequest) => {
			setLoader(true);
			resetSourceOfFundsJuridical();

			try {
				const response = await getJuridicalCustomerData(body);

				if (response) {
					const mappedData = mapJuridicalDataResponseToSchemas(response.data);
					const typeProduct = mappedData.holderData.typeProduct ?? "";
					const hasMultiCompany =
						response.data.faseActual === JuridicalPersonStep.MULTIPLE_COMPANY;

					const { flagCompletado, ...origenFondos } = response.data.origenFondos

					setCompany({ company: mappedData.holderData.company });
					setCustomerCode(body.codCliente);

					const datosCuenta = response.data.datosCuenta;
					if (datosCuenta?.fideicomisario === "1") {
						setTypeClient({ typeClient: "1" });
					} else if (datosCuenta?.fideicomitente === "1") {
						setTypeClient({ typeClient: "2" });
					}
					setActionCard("update");

					setTypePerson({ typePerson: mappedData.accountData.clientType });
					setCompletedTypePerson(true);

					setTypeProduct({ typeProduct });
					setCompletedTypeProduct(true);

					setCorilLinkage({
						hasVinculationCoril: mappedData.accountData.relationship === "1",
						vinculationCoril: mappedData.accountData.relationshipType,
						policyTerms: mappedData.accountData.sendFile === "1",
						addons: mappedData.accountData.treatmentData,
						policyProtection: mappedData.accountData.policyData,
						officer: mappedData.accountData.officer,
					});
					setCompletedCorilLinkage(true);

					setGeneralDataJuridical({
						...mappedData.holderData,
						company: mappedData.holderData.company,
						typeProduct,
					});
					setCompletedGeneralDataJuridical(
						Boolean(response.data.datosTitular?.flagCompletado),
					);

					setProxyDataJuridical(
						mappedData.proxies.map((item, index) =>
							buildAccordionItem(item, "proxy", index),
						),
					);
					setCompletedProxyDataJuridical(mappedData.proxies.length > 0);

					setShareholderNaturalData(
						mappedData.shareholders.shareholderNatural.map((item, index) => ({
							id: `shareholder-natural-${index + 1}`,
							status: "saved",
							type: "natural",
							data: item,
						})),
					);
					setShareholderJuridicalData(
						mappedData.shareholders.shareholderJuridical.map((item, index) => ({
							id: `shareholder-juridical-${index + 1}`,
							status: "saved",
							type: "juridical",
							data: item,
						})),
					);
					setCompletedShareholder(true);

					setBeneficiaryData(
						mappedData.beneficiaries.map((item, index) =>
							buildAccordionItem(item, "beneficiary", index),
						),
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
					setCompletedSourceOfFundsJuridical(
						Boolean(flagCompletado),
					);

					setMultipleCompany({
						hasMultiCompany: hasMultiCompany ? "1" : "0",
					});
					setCompletedMultiCompany(hasMultiCompany);
				}

				return response;
			} finally {
				setLoader(false);
			}
		},
		onSuccess: (data, variables) => {
			if(!data) return;

			if (data.data.completadoGeneral) {
				if (variables.codEmpresa === CompanyType.SAF) {
					router.push(RoutesRegisterCustomer.TYPE_PRODUCT_PAGE);
				} else {
					router.push(RoutesRegisterCustomer.TYPE_PERSON_PAGE);
				}
				return;
			}

			const hasMultiCompany =
				data.data.faseActual === JuridicalPersonStep.MULTIPLE_COMPANY;
			const currentStepPath = getCurrentStepPath(
				data.data.ordenActual,
				hasMultiCompany,
			);

			if (currentStepPath) {
				router.push(currentStepPath);
			}
		}
	});

	return {
		onGetJuridicalPerson
	};
};
