import { LetterInstructionMapper } from "../../../interfaces/response/register-letter-instruction.interface";



export const formatEditLetterInfoBadge = (data: LetterInstructionMapper) => {
	return [
		{ name: "Número", value: data?.numberOfValues },
		{ name: "Código", value: data?.letterCode },
		{ name: "Fecha", value: data?.registrationDate },
		{ name: "Empresa", value: data?.companyName },
		{ name: "Cliente", value: data?.clientName },
	];
};
