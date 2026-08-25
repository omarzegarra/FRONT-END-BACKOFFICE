import { useForm } from "react-hook-form";
import { useQuestionsModalStore, useConsultQuestions } from "../../store/useQuestionsModalStore";
import { getListCategories, getListResponsables, exportQuestions } from "../../services/services-question.service";
import { formatCategoriesResponse } from "../../adapter/categories.adapter";
import { formatResponsables } from "../../adapter/responsable.adapter";
import { useQuery } from "@tanstack/react-query";
import { ManagementQuestionsAnswers } from "../../schemas/management-questions-answers.schema";
import { useCallback, useEffect } from "react";
import { useMutation } from '@tanstack/react-query';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { downloadFile } from '@global/utils/donwloadFile.util';

export interface FormFilterValues {
	searchByQuestion: string;
	searchByAnswer: string;
	category: string;
	responsible: string;
	state: 'Activo' | 'Inactivo' | '';
}

export const useFilterBoxQuestionsAnswers = () => {
	const { control, handleSubmit, watch, reset, formState: { isValid } } = useForm<FormFilterValues>({
		defaultValues: {
			searchByQuestion: "",
			searchByAnswer: "",
			category: "",
			responsible: "",
			state: "",
		},
	});

	const setUrlParams = useConsultQuestions((state) => state.setUrlParams);
	const setBodyRequest = useConsultQuestions((state) => state.setBodyRequest);
	const bodyRequest = useConsultQuestions((state) => state.bodyRequest);

	const openModalCreateQuestion = useQuestionsModalStore((state) => state.openModal);

	const handleOpenCreateQuestion = useCallback(() => {
		openModalCreateQuestion({ data: null, editable: true , newQuestion : true });
	}, [openModalCreateQuestion]);


	const setCategoriesOptions = useQuestionsModalStore((state) => state.setCategoriesOptions);

	// Categorías
	const { data: dataCategories = [] } = useQuery({
		queryKey: ["getListCategories"],
		queryFn: async () => {
			const raw = await getListCategories();
			return formatCategoriesResponse(raw.data);
		},
		staleTime: Infinity,
	});

	const optionsCategories = dataCategories.map((cat: any) => ({ label: cat.name, value: cat.id }));

	useEffect(() => {
		if (optionsCategories.length) {
			setCategoriesOptions(optionsCategories);
		}
	}, [optionsCategories, setCategoriesOptions]);

	// Responsables
	const { data: dataResponsables = [] } = useQuery({
		queryKey: ["getListResponsables"],
		queryFn: async () => {
			const raw = await getListResponsables();
			return formatResponsables(raw.data);
		},
		staleTime: Infinity,
	});

	const optionsResponsables = dataResponsables.map((resp) => ({ label: resp.name, value: resp.id }));

	// Reset del formulario
	const onResetValues = useCallback(() => {
		reset({
			searchByQuestion: "",
			searchByAnswer: "",
			category: "",
			responsible: "",
			state: "",
		});
		setBodyRequest({});
		setUrlParams({ page: 0 });
	}, [reset, setBodyRequest, setUrlParams]);

	// Mapper: del form al backend
	const mapFormToBackend = useCallback((form: FormFilterValues): Partial<ManagementQuestionsAnswers> => ({
		searchByQuestion: form.searchByQuestion,
		searchByAnswer: form.searchByAnswer,
		searchByCategory: form.category || null,
		searchByResponsible: form.responsible || null,
		status: form.state || null,
	}), []);

	// Submit
	const onSubmit = useCallback((data: FormFilterValues) => {
		setBodyRequest(mapFormToBackend(data));
		setUrlParams({ page: 1 });
	}, [setBodyRequest, setUrlParams, mapFormToBackend]);

	const setLoader = useLoaderStore((state) => state.setLoader);

	const handleDownloadQuestion = useMutation({
		mutationFn: () => {
			console.log(bodyRequest);
			setLoader(true);
			return exportQuestions(bodyRequest);
		},
		onSuccess: (data) => {
			downloadFile(data, 'questions.xlsx');
			toast.success('Se descargaron las preguntas correctamente.');
			reset();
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
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		watch,
		//optionsCategories,
		optionsResponsables,
		onResetValues,
		openModalCreateQuestion,
		handleOpenCreateQuestion,
		bodyRequest,
		handleDownloadQuestion,
	};
};
