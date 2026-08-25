import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { AdditionalConfigFormSchema, additionalConfigSchema } from "../../schema/fund-expiration.schema";
import { useGetQuoteValueSpecific } from "../../hooks/useGetQuoteValueSpecific";
import { useUpdateAdditionalConfigFundExp } from "../../hooks/useUpdateAdditionalConfigFundExp";


export const useModalAdditionalConfigFundExp = (fundExpConfig: IFundExpConfigDto, onClose: () => void) => {

    const { control, handleSubmit, formState: { errors, isValid }, watch, setValue } = useForm<AdditionalConfigFormSchema>({
        mode: "all",
        resolver: yupResolver(additionalConfigSchema),
        defaultValues: {
            investmentDate: fundExpConfig.investmentDate ?? '',
            quoteValue: fundExpConfig.quoteValue ?? null
        }
    });

    const watchInvesmentDate = watch("investmentDate")

    const {quoteValue, isFetchingQuoteValue}  = useGetQuoteValueSpecific(watchInvesmentDate, Number(fundExpConfig.codFondo));
    const { updateAdditionalConfigAsync } = useUpdateAdditionalConfigFundExp(onClose);


    useEffect(() => {
        if (quoteValue !== undefined && quoteValue !== null) {
            setValue("quoteValue", quoteValue);
        }
    }, [quoteValue]);

    const onSubmit = (data: AdditionalConfigFormSchema) => {
        updateAdditionalConfigAsync({
            fundProcessId: Number(fundExpConfig.fondoConfigId),
            investmentDate: data.investmentDate,
            investmentQuoteValue: data.quoteValue,
        });
    };

    

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        isFetchingQuoteValue
    };
};
