import { useForm } from "react-hook-form";
import { IFundExpAccountsResponse, IOptionsPaymentResponse } from "../../interfaces/fund-expiration.interface";
import { optionFormSchema, OptionPaymentFormSchema } from "../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetAllBanksFund } from "../../hooks/useGetAllBanksFund";
import { useGetAccountsExpByType } from "../../hooks/useGetAccountsExpByType";
import { useGetColocAgents } from "modules/public-funds/modules/administrator/hooks/useGetColocAgents";
import { useEffect, useState } from "react";
import { mapperToOptionConfigSave, mapperToOptionPaymentSchema } from "../../adapter/fund-expiration.adapter";
import { useGetCatalogByPrefixType } from "../../hooks/useGetCatalogByPrefixType";
import { useUpdateOptionPayConfig } from "../../hooks/useUpdateOptionPayConfig";
import { useUpdateStatusOptionPay } from "../../hooks/useUpdateStatusOptionPay";

export const useModalFormOptionPay = (selectedRow: IOptionsPaymentResponse) => {

    const [accountSelected, setAccountSelected] = useState<IFundExpAccountsResponse>();

    const { control, reset, handleSubmit, formState: { errors, isValid }, watch, setValue } = useForm<OptionPaymentFormSchema>({
        mode: "all",
        resolver: yupResolver(optionFormSchema)
    })

    const { updateOptionPaymentAsync } = useUpdateOptionPayConfig();
    const { listBanksFund, isFetchingListBanksFund } = useGetAllBanksFund()
    const { listCatalog, isFetchingListCatalog } = useGetCatalogByPrefixType("OPCION")
    const { listAccountsFundExp, isFetchingListAccountsFundExp } = useGetAccountsExpByType(null)
    const { colocAgents, isFetchingColocAgents } = useGetColocAgents();

    const onSubmit = (data: OptionPaymentFormSchema) => {
        updateOptionPaymentAsync(mapperToOptionConfigSave(data, selectedRow.id))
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
        if (selectedRow) {
            const formData = mapperToOptionPaymentSchema(selectedRow);
            reset(formData);
        } else {
            reset();
        }
    }, [selectedRow, reset]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        listAccountsFundExp, isFetchingListAccountsFundExp,
        listBanksFund, isFetchingListBanksFund,
        colocAgents, isFetchingColocAgents,
        listCatalog, isFetchingListCatalog,
        handleOnSelect, accountSelected
    };
}