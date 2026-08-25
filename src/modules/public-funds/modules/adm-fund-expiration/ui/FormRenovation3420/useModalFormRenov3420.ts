import { useForm } from "react-hook-form";
import { AccountDecisionFormSchema, accountDecisionFormSchema, AvailableFundFormSchema } from "../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetAllBanksFund } from "../../hooks/useGetAllBanksFund";
import { useGetAccountsExpByType } from "../../hooks/useGetAccountsExpByType";
import { useEffect, useState } from "react";
import { IFundExpAccountsResponse } from "../../interfaces/fund-expiration.interface";
import { BENEFICIARY_TYPE_FUND } from "modules/public-funds/const";
import { useUpdateAccountDecision } from "../../hooks/useUpdateAccountDecision";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetFundDecisionAccount } from "../../hooks/useGetFundDecisionAccount";

export const useModalFormRenov3420 = (fundDecisionId: number) => {

    const [accountSelected, setAccountSelected] = useState<IFundExpAccountsResponse>();

    const { control, reset, handleSubmit, formState: { errors, isValid }, watch, setValue } = useForm<AccountDecisionFormSchema>({
        mode: "all",
        resolver: yupResolver(accountDecisionFormSchema)
    })

    const { fundDecisionAccount, isFetchingFundDecisionAccount } = useGetFundDecisionAccount(fundDecisionId);
    const { listAccountsFundExp, isFetchingListAccountsFundExp } = useGetAccountsExpByType(Number(BENEFICIARY_TYPE_FUND.EMP_3420.value));
    const { updateFundDecisionAccountAsync } = useUpdateAccountDecision();
    const { listBanksFund, isFetchingListBanksFund } = useGetAllBanksFund()
    const router = useRouter();
    const searchParams = useSearchParams();

    const onSubmit = (data: AvailableFundFormSchema) => {
        let saveData = {
            fundDecisionId: fundDecisionId,
            bankAccountId: Number(data.account)
        }
        updateFundDecisionAccountAsync(saveData)
        /* Cierre de modal */
        const params = new URLSearchParams(searchParams.toString());

        params.delete("catalogDecisionId");
        params.delete("fundDecisionId");

        router.replace(`?${params.toString()}`);
    }

    const handleOnSelect = (accountData: IFundExpAccountsResponse) => {
        setAccountSelected(accountData)
    }

    useEffect(() => {
        if (!!accountSelected) {
            setValue("titular", String(accountSelected.accountHolderName));
            setValue("ruc", String(accountSelected.ruc));
            setValue("banco", String(accountSelected.bankId));
            setValue("moneda", String(accountSelected.currencyId));
            setValue("nroCuenta", String(accountSelected.accountNumber));
            setValue("nroCci", String(accountSelected.cci));
        }
    }, [accountSelected]);

    useEffect(() => {
        if (!!fundDecisionAccount) {
            setValue("account", String(fundDecisionAccount.bankAccountId));
        }
    }, [fundDecisionAccount]);


    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        listAccountsFundExp, isFetchingListAccountsFundExp,
        listBanksFund, isFetchingListBanksFund,
        handleOnSelect
    };
}