import { useForm } from "react-hook-form";
import { registerSignatureSchema, RegisterSignatureSchema } from "./schema/register-signature.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerSignatureCorporate } from "../../services/signature-management.service";
import { IRegisterSignatoryCorporateRequest } from "../../interfaces/signature-corp-request.interface";
import { toast } from "react-toastify";
import { formatRegisterSignatureAdapter } from "./adapter/format-register-signature.adapter";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";

interface Props {
	onClose: () => void;
}

export const useModalRegisterSignature = ({ onClose }: Props) => {
	const { control, handleSubmit, formState: { isValid } } = useForm<RegisterSignatureSchema>({
		defaultValues: {
			charge: "",
			company: "",
			docNumber: "",
			docType: "",
			email: "",
			name: "",
		},
		resolver: yupResolver(registerSignatureSchema),
	});

	const queryClient = useQueryClient();

	const { mutateAsync: onRegisterSignature, isPending } = useMutation({
		mutationFn: (body: IRegisterSignatoryCorporateRequest) => registerSignatureCorporate(body),
		onSuccess: () => {
			onClose();
			toast.success('Firma registrada correctamente');
			queryClient.invalidateQueries({ queryKey: ["get-signatures-corp"] });
		},
		onError: (data) => {
			toast.error(data.message);
		},
	});

	const { dataDocumentTypes } = useDocumentTypes();

	const onSubmit = async (data: RegisterSignatureSchema) => {
		const formatData = formatRegisterSignatureAdapter(data);
		await onRegisterSignature(formatData);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		disabled: isPending || !isValid,
		dataDocumentTypes,
		isPending,
	};
};
