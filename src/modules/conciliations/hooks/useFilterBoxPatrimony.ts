import { useForm } from "react-hook-form";
import { useGetPatrimoniesQuery } from "./useGetPatrimoniesQuery";
import { formatDateToYYYYMMDD } from "@global/utils/formatDate";
import { useEffect, useState } from "react";
import { usePatrimonyDataParams } from "../store/usePatrimonyDataParams";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useModal } from "@global/hooks/useModal";
import { useRowSelect } from "@global/providers/RowSelectProvider";


interface IFilterBoxPatrimony {
	library: string;
	dateTo: string;
}

export const useFilterBoxPatrimony = () => {
	const setBodyRequest = usePatrimonyDataParams(
		(state) => state.setBodyRequest
	);

		const [searchLibrary, setSearchLibrary] = useState("");

	const userCode = useAuthStore((state) => state.code);
	const { resetSelectRow } = useRowSelect();
	const moduleCode = useNavigationStore((state) => state?.moduleSelected?.code);
	const optionCode = useNavigationStore((state) => state?.optionsSelected[0]?.code);

	const resetState = usePatrimonyDataParams((state) => state.resetState);

	const transferReconciliation = useModal();

	const { control, handleSubmit, watch, reset } = useForm<IFilterBoxPatrimony>({
		defaultValues: {
			library: "",
			dateTo: ""
		}
	});

	const libraryWatch = watch("library");
	const dateToWatch = watch("dateTo");

	const { data: dataLibraries = [], isFetching: isFetchingLibraries } = useGetPatrimoniesQuery({
		codModulo: String(moduleCode),
		codOpcion: String(optionCode),
		codUsuario: userCode,
		libreria: searchLibrary
	});

	useEffect(() => {
		if (moduleCode && optionCode && userCode) {
			setBodyRequest({
				codModulo: String(moduleCode),
				codOpcion: String(optionCode),
				codUsuario: userCode,
			});
		}
	}, [userCode, moduleCode, optionCode]);

	const onSubmit = (data: IFilterBoxPatrimony) => {
		const { library, dateTo } = data;
		const formatDate = data.dateTo != "" && dateTo
			? formatDateToYYYYMMDD(dateTo)
			: "";

		setBodyRequest({
			libreria: library,
			fechaHasta: formatDate,
			codModulo: String(moduleCode),
			codOpcion: String(optionCode),
			codUsuario: userCode
		});

		resetSelectRow();
	};

	const onResetForm = () => {
		reset({
			library: "",
			dateTo: ""
		})
	}

	useEffect(() => {
		return () => {
			resetState();
		};
	}, []);

	return {
		isFetchingLibraries,
		dataLibraries,
		control,
		handleSubmit,
		onSubmit,
		transferReconciliation,
		libraryWatch,
		dateToWatch,
		onResetForm,
		setSearchLibrary
	};
};
