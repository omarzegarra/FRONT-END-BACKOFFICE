import { useModal } from "@global/hooks/useModal";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useGetListCompaniesProfiling } from "modules/profiling/hooks/useGetListCompaniesProfiling";
import { IGenerateCompanyProfilingRequest } from "modules/profiling/interfaces/profiling.interface";
import { useProfilingData } from "modules/profiling/provider/ProfilingDataProvider";
import { profilingSchema, ProfilingSchema } from "modules/profiling/schemas/profiling.schema";
import { generateCompanyProfiling } from "modules/profiling/services/profiling.service";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export const useFilterBoxProfiling = () => {
	const setLoader = useLoaderStore((state) => state.setLoader);
	const { listCompaniesProfiling } = useGetListCompaniesProfiling();
	const { dataTable, userCode } = useProfilingData();

	const { control, handleSubmit, formState: { isValid }, watch } = useForm<ProfilingSchema>({
		resolver: yupResolver(profilingSchema),
		defaultValues: {
			company: "",
		}
	});

	const company = watch("company");
	const modalConfirmMethods = useModal();

	const { mutateAsync } = useMutation({
		mutationFn: (body: IGenerateCompanyProfilingRequest) => {
			setLoader(true);
			return generateCompanyProfiling(body);
		},
		onSuccess: () => {
			toast.success("La empresa se ha perfilado correctamente");
			modalConfirmMethods.closeModal();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = async (data: ProfilingSchema) => {
		const isExist = dataTable.find(proceso => proceso.companyCode === +data.company && proceso.status === 'PENDIENTE');

		if (isExist) {
			toast.error("Ya existe un proceso pendiente para esta empresa");
			return;
		}

		await mutateAsync({
			codemp: +data.company,
			usuario: +userCode
		});
	};


	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		companiesData: listCompaniesProfiling,
		modalConfirmMethods,
		company
	};
};
