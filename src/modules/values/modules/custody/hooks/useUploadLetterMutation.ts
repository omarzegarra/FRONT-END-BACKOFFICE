import { useMutation } from "@tanstack/react-query";
import { IBodyLetterUpload } from "modules/values/modules/custody/interfaces/request/body-letters.request.interface";
import { letterUpload } from "modules/values/services/letter.service";


export const useUploadLetterMutation = () => {
	const uploadLetterMutation = useMutation({
		mutationKey: ["letter-upload"],
		mutationFn: (body: IBodyLetterUpload) => letterUpload(body),
	});

	return {
		...uploadLetterMutation,
	};
};
