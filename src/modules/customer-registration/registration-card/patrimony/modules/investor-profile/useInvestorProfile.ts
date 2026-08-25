import { useForm } from "react-hook-form";
import { useInvestorProfileStore } from "./store/useInvestorProfileStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { InvestmentEvaluationSchema, investorProfileSchema } from "./schema/investor-profile.schema";

export const useInvestorProfile = () => {
	const initialValues = useInvestorProfileStore((state) => state.initialValues);
	const setIsCompleted = useInvestorProfileStore((state) => state.setIsCompleted);
	const setInitialValues = useInvestorProfileStore((state) => state.setInitialValues);

	const { control, formState: { isValid, errors }, handleSubmit } = useForm<InvestmentEvaluationSchema>({
		mode: "onChange",
		resolver: yupResolver(investorProfileSchema),
		defaultValues: initialValues
	});

	const onSubmit = (data: InvestmentEvaluationSchema) => {
		setInitialValues(data);
		setIsCompleted(true);
	};

	return {
		control,
		isValid,
		errors,
		handleSubmit: handleSubmit(onSubmit)
	};
};
