import { useForm } from "react-hook-form";
import { FilterAddressUbigeoSchema } from "../schemas/update-address-ubigeo";
import { useAddresUbigeoDataParams } from "../store/useAddresUbigeoDataParams";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { formatListAddressUbigeoRequest } from "../adapter/format-list-address-ubigeo.adapter";
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { exportExcelAddress } from "../services/address-ubigeo.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useFilterBoxUpdateIssuer = () => {
	const { control, handleSubmit, reset, watch } = useForm<FilterAddressUbigeoSchema>({
		defaultValues: {
			issuerCode: '',
		},
	});

	const setLoader = useLoaderStore((state) => state.setLoader);
	const resetState = useAddresUbigeoDataParams((state) => state.resetState);
	const { resetSelectRow } = useRowSelect();

	const setBodyRequest = useAddresUbigeoDataParams(
		(state) => state.setBodyRequest
	);

	const { mutateAsync: genenateExcel } = useMutation({
		mutationFn: () => {
			setLoader(true);
			return exportExcelAddress();
		},
		onSuccess: (data) => {
			downloadFile(data, 'listado-direccion-ubigeo.xlsx');
			toast.success('La exportación se ha realizado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const handleExportExcel = async () => {
		await genenateExcel();
	};

	const onSubmit = (data: FilterAddressUbigeoSchema) => {
		const body = formatListAddressUbigeoRequest(data);
		setBodyRequest(body);
		resetSelectRow();
	};

	const handleReset = () => {
		reset();
	};
	useEffect(() => {
		return () => {
			resetState();
		};
	}, []);

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		handleReset,
		handleExportExcel
	};
};
