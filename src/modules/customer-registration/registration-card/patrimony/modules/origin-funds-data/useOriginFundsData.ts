import { yupResolver } from "@hookform/resolvers/yup";
import { ORIGIN_FUNDS } from "modules/customer-registration/consts/mocks";
import { useForm } from "react-hook-form";
import { Account, OriginFundsSchema, originFundsSchema } from "./schema/origin-funds.schema";
import { useEffect, useState } from "react";
import { DEFAULT_ORIGIN_FUND_DATA } from "../../const";
import { useOriginFundsStore } from "./store/useOriginFundsStore";

export const useOriginFundsData = () => {
	const setIsCompleted = useOriginFundsStore((state) => state.setIsCompleted);
	const initialValues = useOriginFundsStore((state) => state.initialValues);
	const setInitialValues = useOriginFundsStore((state) => state.setInitialValues);

	const {
		control,
		formState: { isValid, errors },
		handleSubmit,
		watch,
		reset,
	} = useForm<OriginFundsSchema>({
		mode: 'onChange',
		resolver: yupResolver(originFundsSchema),
		defaultValues: DEFAULT_ORIGIN_FUND_DATA
	});

	const [accounts, setAccounts] = useState<Account[]>([]);
	const originFundsWatch = watch('originFunds');

	const onSubmit = (data: OriginFundsSchema) => {
		const { originFunds, ...account } = data;
		setAccounts([...accounts, account]);

		reset({
			...DEFAULT_ORIGIN_FUND_DATA,
			originFunds: originFundsWatch
		});
	};

	const handleSendData = () => {
		setIsCompleted(true);
		setInitialValues({
			accounts,
			originFunds: originFundsWatch
		});
	};

	const handleRemoveAccount = (index: number) => {
		const newData = accounts.filter((_, i) => i !== index);
		setAccounts(newData);
	};

	/*
		TODO: Persistence of values 

		useEffect(() => {
		reset({
			...DEFAULT_ORIGIN_FUND_DATA,
			originFunds: initialValues.originFunds
		});

		setAccounts(initialValues.accounts);
	}, [initialValues, reset]);
	*/


	return {
		control,
		isValid,
		originFundsData: ORIGIN_FUNDS,
		handleSubmit: handleSubmit(onSubmit),
		handleRemoveAccount,
		accounts,
		handleSendData,
		originFundsWatch,
		errors
	};
};
