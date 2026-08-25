
import { RegisterLetterInstructionSchema } from "../schemas/letter-instruction.schema";

export const registerLetterInstructionFormat = (data: RegisterLetterInstructionSchema) => ({
	codEmpresa: +data.company,
	codCliente: +data.customer,
	referencia: data.reference,
	firmadoPor: data.signedBy,
});
