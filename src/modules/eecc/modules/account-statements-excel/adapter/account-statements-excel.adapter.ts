import { GenerateAccountStatementseExcelRequest } from "../interfaces/account-statements-excel.interface";
import { AccountStatementsExcelSchema } from "../schemas/account-statements-excel.schema";

interface AccountExcelStatement extends AccountStatementsExcelSchema {
    token: string;
}

export const formatAccountStatementAdapter = (data: AccountExcelStatement): GenerateAccountStatementseExcelRequest => {
    const [, month] = data.dateMonth.split('-').map(String);

    return {
        year: data.dateYear,
        month: month,
        code: data.clientCode,
        token: data.token,
    };
};