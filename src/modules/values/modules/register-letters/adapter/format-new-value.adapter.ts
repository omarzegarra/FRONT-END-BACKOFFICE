import { formatDateFormYYYYMMDD, formatDateToYYYYMMDD } from "@global/utils/formatDate";
import { IEditLetterForm } from "../../../interfaces/edit-letter-form-interface";
import { IBodyRegisterNewValueMapper } from "../../../interfaces/request/register-new-value.interface";
import { EditLetterFormSchema } from "../schemas/letter-instruction.schema";
import { IValuesCustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";

export function formatNewValueAdapter(data: IEditLetterForm): IBodyRegisterNewValueMapper {
	return {
		nemonico: data.investment,
		tipoAplicacion: data.aplication,
		numDocumento: data.documentNumber,
		importe: parseFloat(data.amount),
		codObligado: parseInt(data.required, 10),
		fecEmision: formatDateToYYYYMMDD(data.dateStart),
		fecVencimiento: formatDateToYYYYMMDD(data.dateEnd)
	};
}

export const formatCustodyToFormSchema = (data: IValuesCustodyLetter): EditLetterFormSchema => {
	return {
		investment: data.memotechnical,
		aplication: data.appTypeCode,
		documentNumber: data.docNumberValue,
		amount: data.amountValue.toString(),
		required: data.codRequiredValue.toString(),
		dateStart: formatDateFormYYYYMMDD(data.dateIssueValue),
		dateEnd: formatDateFormYYYYMMDD(data.dateExpirationValue),
		number: data.valueCode?.toString(),
		type: data.appTypeDescription,
		currencyType: data.descCurrencyValue,
	};
};