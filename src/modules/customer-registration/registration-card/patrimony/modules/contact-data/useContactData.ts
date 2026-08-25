import { ContactDataSchema, contactDataSchema } from "./schema/contac.schema";
import { useContactDataStore } from "./store/useContactDataStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useCallback, useEffect } from "react";
import { DocType } from "@global/constants/enums";
import { useDocumentType } from "@global/hooks/useDocumentType";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";

export const useContactData = () => {
	const initialValues = useContactDataStore((state) => state.initialValues);
	const setIsCompleted = useContactDataStore((state) => state.setIsCompleted);
	const setInitialValues = useContactDataStore((state) => state.setInitialValues);

	const { control, formState: { errors, isValid }, handleSubmit, watch, setValue } = useForm<ContactDataSchema>({
		mode: "onChange",
		resolver: yupResolver(contactDataSchema),
		defaultValues: initialValues
	});

	const { dataDocuments } = useDocumentType();
	const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();

	const watchDocType = watch("documentType");
	const watchDocNumber = watch("documentNumber");

	const getReniecData = useCallback(async () => {
		if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
		const data = await onDocumentReniec(watchDocNumber);
		setValue("firstName", data.givenNames, { shouldValidate: true });
		setValue("maternalSurname", data.lastNameMother, { shouldValidate: true });
		setValue("paternalSurname", data.lastNameFather, { shouldValidate: true });
	}, [watchDocType, watchDocNumber, onDocumentReniec, setValue]);

	useEffect(() => {
		getReniecData();
	}, [getReniecData]);

	const onSubmit = (data: ContactDataSchema) => {
		console.log(data);
		setIsCompleted(true);
		setInitialValues(data);
	};

	return {
		control,
		errors,
		isValid,
		documentTypes: dataDocuments,
		documentTypeWatch: watchDocType,
		handleSubmit: handleSubmit(onSubmit),
		isFetchingDocumentReniec
	};
};
