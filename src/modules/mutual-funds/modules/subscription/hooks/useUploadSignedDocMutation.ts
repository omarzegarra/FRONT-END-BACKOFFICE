import { useMutation } from "@tanstack/react-query";
import { signedDocUpload } from "../services/subscription.service";


export const useUploadSignedDocMutation = () => {
	const uploadLetterMutation = useMutation({
		mutationKey: ["upload-signed-docs"],
		mutationFn: (body: FormData) => signedDocUpload(body),
	});

	return {
		...uploadLetterMutation,
	};
};
