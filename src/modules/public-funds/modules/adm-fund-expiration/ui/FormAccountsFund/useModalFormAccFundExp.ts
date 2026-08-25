import { useForm } from "react-hook-form";
import { accountFundExpFormSchema, AccountFundExpFormSchema } from "../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { mapperToAccountFundExpSave, mapperToAccountFundExpSchema } from "../../adapter/fund-expiration.adapter";
import { useGetAllBanksFund } from "../../hooks/useGetAllBanksFund";
import { useGetAllAccountTypes } from "../../hooks/useGetAllAccountTypes";
import { useUpsertBankAccountFund } from "../../hooks/useUpsertBankAccountFund";
import { IFundExpAccountsResponse } from "../../interfaces/fund-expiration.interface";

export const useModalFormAccFundExp = (selectedRow: IFundExpAccountsResponse) => {

    const { control, handleSubmit, reset, formState: { errors, isValid } } = useForm<AccountFundExpFormSchema>({
        mode: "all",
        resolver: yupResolver(accountFundExpFormSchema)
    })

    const { listBanksFund, isFetchingListBanksFund} = useGetAllBanksFund()
    const { listAccountTypes, isFetchingAccountTypes } = useGetAllAccountTypes();
    const { saveBankAccountFundAsync } = useUpsertBankAccountFund();

    const onSubmit = (data: AccountFundExpFormSchema) => {

        let saveData = !!selectedRow 
            ? mapperToAccountFundExpSave(data, selectedRow.id) 
            : mapperToAccountFundExpSave(data, null);

        saveBankAccountFundAsync(saveData);
    }

    useEffect(() => {
        if (selectedRow) {
            const formData = mapperToAccountFundExpSchema(selectedRow);
            reset(formData);
        } else {
            reset();
        }
    }, [selectedRow, reset]);
1
    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        listBanksFund, isFetchingListBanksFund,
        listAccountTypes, isFetchingAccountTypes
    };
}