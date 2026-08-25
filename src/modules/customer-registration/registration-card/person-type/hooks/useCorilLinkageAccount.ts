import { useUpdateEffect } from "@global/hooks/useUpdateEffect";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCorilLink } from "modules/customer-registration/hooks/customer-registration/useCorilLink";
import { useStoresNaturalSteps } from "modules/customer-registration/hooks/useStoresNaturalSteps";
import { getBusinessRules } from "modules/customer-registration/services/services-customer-card.service";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

export const useCorilLinkageAccount = () => {
	const { corilLinkData, corilAuthorizedData, company } = useCorilLink();
	const { setValue, control, watch } = useFormContext();

	const {isCompletedSourceOfFunds} = useStoresNaturalSteps()

	const vinculationCorilWatch = watch("hasVinculationCoril");

	const handleCheckboxChange = (value: boolean) => {
		setValue("hasVinculationCoril", value, {
			shouldValidate: true,
		});
	};

	useUpdateEffect(() => {
		setValue("vinculationCoril", "", {
			shouldValidate: true,
		});
	}, [vinculationCorilWatch]);

	const { data, isFetching } = useQuery({
		queryKey: ["terms-conditions-rules"],
		queryFn: () => getBusinessRules({
			codigoEmpresa: company,
			clave: "TERMINO_CONDICIONES"
		})
	});

	return {
		corilLinkData,
		corilAuthorizedData,
		company,
		handleCheckboxChange,
		vinculationCorilWatch,
		control,
		linkRules: data?.data || "#",
		isFetchingLinkRules: isFetching,
		isCompletedSourceOfFunds
	};
};
