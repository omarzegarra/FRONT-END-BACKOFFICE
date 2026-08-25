import { useForm } from "react-hook-form";
import { SubmissionDocumentsSchema, submissionDocumentsSchema } from "./schema/submission-documents.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSubmissionDocumentsStore } from "./store/useSubmissionDocumentsStore";

export const SubmissionDocuments = () => {
	const setIsCompleted = useSubmissionDocumentsStore((state) => state.setIsCompleted);
	const initialValues = useSubmissionDocumentsStore((state) => state.initialValues);
	const setInitialValues = useSubmissionDocumentsStore((state) => state.setInitialValues);

	const { control, formState: { isValid }, handleSubmit } = useForm<SubmissionDocumentsSchema>({
		mode: 'onChange',
		resolver: yupResolver(submissionDocumentsSchema),
		defaultValues: initialValues
	});

	const onSubmit = (data: SubmissionDocumentsSchema) => {
		console.log(data);
		setIsCompleted(true);
		setInitialValues(data);
	};

	return {
		control,
		isValid,
		handleSubmit: handleSubmit(onSubmit),
	};
};
