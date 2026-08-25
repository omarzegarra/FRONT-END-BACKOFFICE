import { useForm } from "react-hook-form";
import { IRequestQuestion } from "../../interface/request/request-question.interface";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQuestionsModalStore } from "../../store/useQuestionsModalStore";
import { saveQuestions, updateQuestions } from '../../services/services-question.service';
import { useCallback, useEffect } from "react";
import * as Yup from "yup";
import { useMutation } from '@tanstack/react-query';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { queryClient } from "@global/providers";
import { useAuthStore } from "@global/store/auth/useAuthStore";

// Schema Yup para validar el formulario
const saveQuestionSchema = Yup.object().shape({
	id: Yup.number().optional(),
	question: Yup.string().required("La pregunta es requerida"),
	answer: Yup.string().required("La respuesta es requerida"),
	isClientOnly: Yup.boolean().required(),
	categoryId: Yup.number().required("La categoría es requerida"),
	isFrequent: Yup.boolean().optional(),
});

export const useModalActionsQuestions = () => {
	const isEditable = useQuestionsModalStore(state => state.isEditable);
	const isNewQuestion = useQuestionsModalStore(state => state.isNewQuestion);
	const selectedQuestion = useQuestionsModalStore(state => state.currentQuestion);
	const closeModal = useQuestionsModalStore(state => state.closeModal);
	const setLoader = useLoaderStore((state) => state.setLoader);
	const user = useAuthStore((state) => state.user);

	const { control, handleSubmit, reset, formState: { isValid } } = useForm<IRequestQuestion>({
		resolver: yupResolver(saveQuestionSchema),
		mode: "onChange",
		defaultValues: {
			id: undefined,
			question: "",
			answer: "",
			isClientOnly: false,
			categoryId: undefined,
			isFrequent: false,
			responsible: "",
			date: ""
		}
	});

	useEffect(() => {
		reset({
			id: selectedQuestion.id ? Number(selectedQuestion.id) : undefined,
			question: selectedQuestion.question ?? "",
			answer: selectedQuestion.answer ?? "",
			isClientOnly: false,
			categoryId: isNewQuestion ? 1 : selectedQuestion.category.id ?? 1,
			isFrequent: selectedQuestion.isFaq ?? false,
			responsible: isNewQuestion ? user : selectedQuestion.createdBy ?? user,
			date: isNewQuestion ?new Date().toISOString():selectedQuestion.dateCreated ?? new Date().toISOString(),
		});
	}, [isEditable, selectedQuestion, isNewQuestion, reset]);

	const handleSubmitQuestion = useMutation({
		mutationFn: (data: IRequestQuestion) => {
			setLoader(true);
			return !data.id && isNewQuestion
				? saveQuestions(data)
				: updateQuestions(data.id!, data);
		},
		onSuccess: () => {
			toast.success("Pregunta guardada correctamente");
			//queryClient.invalidateQueries(['list-questions']);
			queryClient.invalidateQueries({queryKey: ["list-questions"]});
			closeModal();
		},
		onError: (error: any) => {
			toast.error(error.message || "Error al guardar");
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = (data: IRequestQuestion) => {
		handleSubmitQuestion.mutate(data);
	};


	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		isEditable,
		isNewQuestion
	};
};
