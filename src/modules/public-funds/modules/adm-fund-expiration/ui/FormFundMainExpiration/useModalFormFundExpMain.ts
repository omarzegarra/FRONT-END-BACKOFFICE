import { useForm } from "react-hook-form";
import { fundExpMainFormSchema, FundExpMainFormSchema } from "../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import dayjs from "dayjs";
import { useGetNonWorkingDays } from "../../hooks/useGetNonWorkingDays";
import { IFundExpMainConfigDto } from "../../interfaces/fund-expiration.interface";
import { mapperToFundFormExpMainSchema } from "../../adapter/fund-expiration.adapter";
import { useUpsertFundExpPreConfig } from "../../hooks/useUpsertFundExpPreConfig";

export const useModalFormFundExpMain = (fundExpMainConfig: IFundExpMainConfigDto) => {

    const { control, watch, handleSubmit, trigger, formState: { errors, isValid }, reset } = useForm<FundExpMainFormSchema>({
        mode: "all",
        resolver: yupResolver(fundExpMainFormSchema)
    })

    const { listNonWorkingDays, isFetchingListNonWorkDays } = useGetNonWorkingDays([dayjs().year()]);
    const { preConfigFundExpirationAsync } = useUpsertFundExpPreConfig();

    const onSubmit = (data: FundExpMainFormSchema) => {

        const saveData: IFundExpMainConfigDto = {
            ...fundExpMainConfig,
            rate: data.rate,
            term: data.term,
            expirationQuote: data.expirationQuote.replace(/,/g, ''),
            expirationDate: data.expirationDate,
            paymentDate: data.paymentDate,
        };

        preConfigFundExpirationAsync(saveData);
    }

    useEffect(() => {
        if (!fundExpMainConfig) return;
        reset(mapperToFundFormExpMainSchema(fundExpMainConfig));
    }, [fundExpMainConfig])

    useEffect(() => {
        const fundExpirationConfig = watch((value, { name }) => {
            if (name === "expirationDate") {
                trigger("paymentDate"); //forza revalidar el otro campo
            }
        });
        return () => fundExpirationConfig.unsubscribe();
    }, [watch, trigger]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        listNonWorkingDays,
        isFetchingListNonWorkDays
    };
}