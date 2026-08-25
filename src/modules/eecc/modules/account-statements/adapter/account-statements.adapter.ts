import { GenerateAccountStatementsRequest } from "../interfaces/account-statements.interface";
import { AccountStatementsSchema } from "../schemas/account-statements.schema";

interface AccountStatement extends AccountStatementsSchema {
	token: string;
}

export const formatAccountStatementAdapter = (data: AccountStatement): GenerateAccountStatementsRequest => {
	const [, month] = data.dateMonth.split('-').map(String);

	return {
		year: data.dateYear,
		month: month,
		code: data.clientCode,
		token: data.token,
	};
};