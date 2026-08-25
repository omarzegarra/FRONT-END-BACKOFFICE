import { useFieldArray, useForm } from "react-hook-form";
import { relatedPersonsArraySchema, RelatedPersonsArraySchema } from "./schema/customer-related.schema";
import { toast } from "react-toastify";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { DEFAULT_RELATED_PERSON_VALUES } from "../../const";
import { useCustomerRelatedStore } from "./store/useCustomerRelatedStore";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";

export const useCustomerRelated = () => {
	const setIsCompleted = useCustomerRelatedStore((state) => state.setIsCompleted);
	const setInitialValues = useCustomerRelatedStore((state) => state.setInitialValues);
	const initialValues = useCustomerRelatedStore((state) => state.relations);

	const formMethods = useForm<RelatedPersonsArraySchema>({
		mode: "onChange",
		resolver: yupResolver(relatedPersonsArraySchema),
		defaultValues: {
			related: initialValues
		},
	});

	const { fields, append, remove } = useFieldArray<RelatedPersonsArraySchema>({
		control: formMethods.control,
		name: "related",
	});

	const { dataDocumentTypes } = useDocumentTypes();

	const [openIndex, setOpenIndex] = useState(0);

	const handleChangeOpenIndex = (index: number) => {
		setOpenIndex(index);
	};

	const addRelated = () => {
		if (!formMethods.formState.isValid) return toast.error("Complete todos los campos o corrija los que tengan errores para agregar otro apoderado");
		append(DEFAULT_RELATED_PERSON_VALUES);
		setOpenIndex(fields.length);
	};

	const removeRelated = (index: number) => {
		remove(index);
		setOpenIndex((prev) => prev - 1);
	};

	const submitAllForms = async (data: RelatedPersonsArraySchema) => {
		console.log(data);
		setIsCompleted(true);
		setInitialValues(data.related);
	};

	return {
		addRelated,
		removeRelated,
		fields,
		handleChangeOpenIndex,
		openIndex,
		handleSubmit: formMethods.handleSubmit(submitAllForms),
		dataDocumentTypes,
		formMethods
	};
};
