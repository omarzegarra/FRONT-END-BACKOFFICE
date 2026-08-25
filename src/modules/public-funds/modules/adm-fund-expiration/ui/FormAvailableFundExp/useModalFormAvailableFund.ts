import { useForm } from "react-hook-form";
import { availableFundFormSchema, AvailableFundFormSchema, FundExpFormSchema, fundExpirationFormSchema } from "../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetColocAgents } from "modules/public-funds/modules/administrator/hooks/useGetColocAgents";
import { IAvailableFundRenovResponse } from "../../interfaces/fund-expiration.interface";
import { useEffect } from "react";
import { mapperToAvailableFundExpSchema, mapperToSaveAvailableFundRenov } from "../../adapter/fund-expiration.adapter";
import { useGetAvailableFunds } from "../../hooks/useGetAvailableFunds";
import { useGetAccountsByFund } from "../../hooks/useGetAccountsByFund";
import { useGetQuoteValueSpecific } from "../../hooks/useGetQuoteValueSpecific";
import { useUpsertRenovationSAF } from "../../hooks/useUpsertRenovationSAF";

export const useModalFormAvailableFund = (availableFund: IAvailableFundRenovResponse, fundDecisionId: number) => {

    const { control, reset, handleSubmit, formState: { errors, isValid }, watch, setValue } = useForm<AvailableFundFormSchema>({
        mode: "all",
        resolver: yupResolver(availableFundFormSchema)
    })

    const watchFundCode = watch("availableFund")
    const watchInvesmentDate = watch("invesmentDate")

    const {colocAgents, isFetchingColocAgents}  = useGetColocAgents();
    const {listAvailableFunds, isFetchingListAvailableFunds}  = useGetAvailableFunds();
    const {listAccountsByFund, isFetchingListAccountsByFund}  = useGetAccountsByFund(Number(watchFundCode));
    const {quoteValue, isFetchingQuoteValue}  = useGetQuoteValueSpecific(watchInvesmentDate, Number(watchFundCode));
    const { upsertRenovationSAFAsync } = useUpsertRenovationSAF();

    const onSubmit = (data: AvailableFundFormSchema) => {
        let saveData = mapperToSaveAvailableFundRenov(data, fundDecisionId, availableFund)
        upsertRenovationSAFAsync(saveData)
    }

    useEffect(() => {
            if (availableFund) {
                const formData = mapperToAvailableFundExpSchema(availableFund);
                reset(formData);
            } else {
                reset();
            }
        }, [availableFund, reset]);

    useEffect(() => {
            if (!!quoteValue) {
                setValue("valueQuote", String(quoteValue));
            }
        }, [quoteValue]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        colocAgents, isFetchingColocAgents,
        listAvailableFunds, isFetchingListAvailableFunds,
        listAccountsByFund, isFetchingListAccountsByFund,
        quoteValue, isFetchingQuoteValue
    };
}