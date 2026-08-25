import { useForm } from "react-hook-form";
import { FundExpFormSchema, fundExpirationFormSchema } from "../../schema/fund-expiration.schema";
import { TYPE_CATALOG_FUNDEXP } from "modules/public-funds/const";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetFundExpCatalog } from "../../hooks/useGetFundExpCatalog";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";
import { useEffect } from "react";
import { mapperToFundExpSave, mapperToRegisterFormExp } from "../../adapter/fund-expiration.adapter";
import { useUpsertFundExpConfig } from "../../hooks/useUpsertFundExpConfig";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { useGetNonWorkingDays } from "../../hooks/useGetNonWorkingDays";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";

export const useModalRegisterFundExp = (fundExpConfig: IFundExpConfigDto) => {

    const { control, watch, handleSubmit, trigger, formState: { errors, isValid } } = useForm<FundExpFormSchema>({
        defaultValues: mapperToRegisterFormExp(fundExpConfig),
        mode: "all",
        resolver: yupResolver(fundExpirationFormSchema)
    })

    const { listCatalog, isFetchingListCatalog } = useGetFundExpCatalog(TYPE_CATALOG_FUNDEXP.PROCESO)
    const { listNonWorkingDays, isFetchingListNonWorkDays } = useGetNonWorkingDays([dayjs().year()]);
    const { upsertFundExpirationAsync } = useUpsertFundExpConfig();

    const onSubmit = (data: FundExpFormSchema) => {        
            let saveData = mapperToFundExpSave(data, fundExpConfig);
            upsertFundExpirationAsync(saveData)        
    }

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "fechaInicio") {
                trigger("fechaFin"); //forza revalidar el otro campo
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, trigger]);
    1
    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        listCatalog,
        isFetchingListCatalog,
        listNonWorkingDays, 
        isFetchingListNonWorkDays
    };
}