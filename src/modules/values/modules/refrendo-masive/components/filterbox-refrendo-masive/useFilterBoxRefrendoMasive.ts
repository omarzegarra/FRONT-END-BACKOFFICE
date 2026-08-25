import { useForm } from "react-hook-form";
import { refrendoMasiveSchema, RefrendoMasiveSchema } from "../../schema/refrendo-masive.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useGetFiltersListRefrendo } from "../../hooks/useGetFiltersListRefrendo";
import { useGetClientsListRefrendo } from "../../hooks/useGetClientsListRefrendo";
import { DEFAULT_VALUES_FILTER_REFRENDO } from "../../const";
import { useRefrendoMasiveProvider } from "../../provider/RefrendoMasiveProvider";
import { URL_PARAMS_REFRENDO, useRefrendoMasiveParams } from "../../store/useRefrendoMasiveParams";
import { useMutation } from "@tanstack/react-query";
import { downloadOrderRefrendo } from "../../services/refrendo-masive.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useFilterBoxRefrendoMasive = () => {
	const [checked, setChecked] = useState(false);
	const { refrendo, modalDigitalOrder,resetRefrendos,loading } = useRefrendoMasiveProvider();

	const setBodyRequest = useRefrendoMasiveParams((state) => state.setBodyRequest);
	const setUrlParams = useRefrendoMasiveParams((state) => state.setUrlParams);
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { filtersListRefrendo } = useGetFiltersListRefrendo();
	const { clientsList, isFetchingClients, setSearch } = useGetClientsListRefrendo();

	const { control, handleSubmit, formState: { isValid }, setValue, watch, reset } = useForm<RefrendoMasiveSchema>({
		resolver: yupResolver(refrendoMasiveSchema),
		defaultValues: DEFAULT_VALUES_FILTER_REFRENDO
	});

	const watchDateFrom = watch("dateFrom");

	const handleChecked = () => {
		setChecked(!checked);
	};

	const handleReset = () => {
		reset(DEFAULT_VALUES_FILTER_REFRENDO);
		setChecked(false);
	};

	useEffect(() => {
		setValue("showOnlyUnsigned", checked, { shouldValidate: true });
	}, [checked, setValue]);


	const { mutateAsync } = useMutation({
		mutationFn: (body: string[]) => {
			setLoader(true);
			return downloadOrderRefrendo(body);
		},
		onSuccess: (data) => {
			downloadFile(data, "ordenes-refrendo.pdf");
		},
		onError: () => {
			toast.error("Error al descargar el archivo");
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const handleDownload = async () => {
		const formatBody = refrendo.map((item) => item.orderNumber);
		await mutateAsync(formatBody);
	};

	const onSubmit = (data: RefrendoMasiveSchema) => {
		setBodyRequest(data);
		setUrlParams(URL_PARAMS_REFRENDO);
		resetRefrendos()
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		refrendo,
		handleChecked,
		checked,
		filtersListRefrendo,
		clientsList,
		isFetchingClients,
		setSearch,
		watchDateFrom,
		handleReset,
		modalDigitalOrder,
		handleDownload,
		loading
	};
};
