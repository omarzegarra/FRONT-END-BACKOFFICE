import { useForm } from "react-hook-form";
import { editSignatureSchema, EditSignatureSchema } from "./schema/edit-signature.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ISignatoryCorpFormat } from "../../interfaces/signature-corp-response.interface";
import { useEffect } from "react";
import { updateSignatureCorporate } from "../../services/signature-management.service";
import { ISignatoryCorporateUpdateRequest } from "../../interfaces/signature-corp-request.interface";
import { formatUpdateSignatureAdapter } from "./adapter/format-update-signature.adapter.interface";
import { toast } from "react-toastify";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";

export const useModalEditSignature = (dataModal: ISignatoryCorpFormat, onClose: () => void) => {
	const { control, handleSubmit, formState: { isValid }, setValue } = useForm<EditSignatureSchema>({
		defaultValues: {
			charge: "",
			docNumber: "",
			docType: "",
			email: "",
			name: "",
		},
		resolver: yupResolver(editSignatureSchema),
	});

	useEffect(() => {
		if (dataModal) {
			setValue("charge", dataModal.charge, { shouldValidate: true });
			setValue("docNumber", dataModal.docNumber, { shouldValidate: true });
			setValue("docType", dataModal.docType, { shouldValidate: true });
			setValue("email", dataModal.email, { shouldValidate: true });
			setValue("name", dataModal.name, { shouldValidate: true });
		}
	}, [dataModal]);

	const queryClient = useQueryClient();

	const { mutateAsync: onUpdateSignature, isPending } = useMutation({
		mutationFn: (body: ISignatoryCorporateUpdateRequest) => updateSignatureCorporate(body),
		onSuccess: () => {
			onClose();
			toast.success('Firma actualizada correctamente');
			queryClient.invalidateQueries({ queryKey: ["get-signatures-corp"] });
		},
		onError: (data) => {
			toast.error(data.message);
		},
	});

	const { dataDocumentTypes } = useDocumentTypes();

	const onSubmit = async (data: EditSignatureSchema) => {
		const formatData = formatUpdateSignatureAdapter({
			...data,
			companyCode: dataModal.companyCode,
			idSigner: dataModal.idSigner
		});

		await onUpdateSignature(formatData);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		disabled: !isValid || isPending,
		isPending,
		dataDocumentTypes
	};
};
