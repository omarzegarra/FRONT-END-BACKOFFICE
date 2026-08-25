import { useForm } from "react-hook-form";
import { massiveEvaluationSchema, MassiveEvaluationSchema } from "../schemas/massive-evaluation.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useModal } from "@global/hooks/useModal";
import { useMutation } from "@tanstack/react-query";
import { consultMassiveProcess, downloadTemplateEvaluation } from "../services/massive-evaluation.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useRouter } from "next/navigation";

export const useMassiveEvaluation = () => {
	const modalMethods = useModal();
	const setLoader = useLoaderStore((state) => state.setLoader);
	const username = useAuthStore((state) => state.fullname);
	const router = useRouter();

	const formMethods = useForm<MassiveEvaluationSchema>({
		resolver: yupResolver(massiveEvaluationSchema),
		defaultValues: {
			date: new Date().toISOString().split('T')[0],
			file: null,
		}
	});

	const { mutateAsync: consultMassiveProcessMutation } = useMutation({
		mutationKey: ["consult-massive-process"],
		mutationFn: (body: FormData) => {
			setLoader(true);
			return consultMassiveProcess(body);
		},
		onSuccess: (data) => {
			toast.success(data.message);
			router.push(`/intranet/riesgos/reporte-masivo`);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const { mutateAsync: downloadTemplateEvaluationMutation } = useMutation({
		mutationKey: ["download-massive-evaluation-template"],
		mutationFn: () => {
			setLoader(true);
			return downloadTemplateEvaluation();
		},
		onSuccess: (data) => {
			const url = URL.createObjectURL(data);
			const a = document.createElement("a");
			a.href = url;
			a.download = `evaluacion-masiva-template.xlsx`;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			URL.revokeObjectURL(url);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onSubmit = async (data: MassiveEvaluationSchema) => {
		const formData = new FormData();

		formData.append("username", username);
		formData.append("fecha", data.date);
		formData.append("listaClientes", data.file);

		await consultMassiveProcessMutation(formData);
	};

	const onDownloadTemplate = () => {
		downloadTemplateEvaluationMutation();
	};

	return {
		formMethods,
		handleSubmit: formMethods.handleSubmit(onSubmit),
		modalMethods,
		onDownloadTemplate
	};
};
