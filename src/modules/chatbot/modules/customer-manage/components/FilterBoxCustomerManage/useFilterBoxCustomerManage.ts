import { useForm } from "react-hook-form";
import { customerManageSchema, CustomerManageSchema } from "../../schemas/customer-manage.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useConsultCustomerStore } from "../../store/useConsultCustomerStore";
import { useCallback, useEffect } from "react";
import { useMutation } from '@tanstack/react-query';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { exportListSessions } from "../../services/services-campaign.service";

const DEFAULT_VALUES = {
	documentNumber: "",
	clientName: "",
	clientCode: "",
	state: "",
};

export const useFilterBoxCustomerManage = () => {
	const setUrlParams = useConsultCustomerStore((state) => state.setUrlParams);
	const setBodyRequest = useConsultCustomerStore((state) => state.setBodyRequest);
	const bodyRequest = useConsultCustomerStore((state) => state.bodyRequest);

	const { control, handleSubmit, reset, formState: { isValid } } = useForm<CustomerManageSchema>({
		resolver: yupResolver(customerManageSchema),
		defaultValues: DEFAULT_VALUES
	});

	const onSubmit = (data: CustomerManageSchema) => {
		setUrlParams({
			page: 1,
		});
		setBodyRequest({
			clientCode: data.clientCode,
			clientName: data.clientName,
			documentNumber: data.documentNumber,
			state: data.state
		});
	};

	const onResetValues = () => {
		reset(DEFAULT_VALUES);
	};

	const setLoader = useLoaderStore((state) => state.setLoader);

	const handleDownloadSession = useMutation({
		mutationFn: () => {
			console.log(bodyRequest);
			setLoader(true);
			return exportListSessions(bodyRequest);
		},
		onSuccess: (data) => {
			const today = new Date();
    		const fileName = `registros_${today.getDate()}_${today.getMonth() + 1}_${today.getFullYear()}.xlsx`;
			downloadFile(data, fileName);
			toast.success('Se descargaron las sesiones correctamente.');
			reset(DEFAULT_VALUES);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	return {
		control,
		isValid,
		onResetValues,
		handleSubmit: handleSubmit(onSubmit),
		handleDownloadSession,
	};
};
