import { useModal } from "@global/hooks/useModal";
import { useForm } from "react-hook-form";
import { accountStatementsSchema, AccountStatementsSchema } from "../schemas/account-statements.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { useMutation } from "@tanstack/react-query";
import { generateAccountStatement } from "../services/account-statements.service";
import { GenerateAccountStatementsRequest } from "../interfaces/account-statements.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { getTokenFromCookie } from "@global/utils/cookies";
import { formatAccountStatementAdapter } from "../adapter/account-statements.adapter";

export const useAccountStatements = () => {
	const modalMethods = useModal();
	const [search, setSearch] = useState("");
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { control, handleSubmit, formState: { isValid } } = useForm<AccountStatementsSchema>({
		resolver: yupResolver(accountStatementsSchema),
	});

	const { dataCustomers, isFetchingCustomers } = useCustomers(
		"21",
		search
	);

	const token = getTokenFromCookie();

	const { mutateAsync } = useMutation({
		mutationFn: async (data: GenerateAccountStatementsRequest) => {
			setLoader(true);
			return await generateAccountStatement(data);
		},
		onSuccess: (data) => {
			downloadFile(data, "estado-cuenta.pdf");
			modalMethods.closeModal();
			toast.success("Estado de cuenta generado exitosamente");
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onSubmit = async (data: AccountStatementsSchema) => {
		const formatData = formatAccountStatementAdapter({
			token: await token,
			...data
		});

		await mutateAsync(formatData);
	};


	return {
		control,
		modalMethods,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		setSearch,
		dataCustomers,
		isFetchingCustomers,
	};
};
