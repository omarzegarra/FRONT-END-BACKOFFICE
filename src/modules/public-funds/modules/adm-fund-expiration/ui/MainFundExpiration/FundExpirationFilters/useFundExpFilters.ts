import { useForm } from "react-hook-form";
import { useFundExpirationContext } from "../../../provider/FundExpirationProvider";
import { FundExpFilterSchema, fundExpirationFilterSchema } from "../../../schema/fund-expiration.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INITIAL_VALUES_FUNDEXPIRATION_FILTERS, INITIAL_VALUES_PAGINATION } from "modules/public-funds/const";
import { useEffect, useState } from "react";
import { queryClient } from "@global/providers";


export const useFundExpFilters = () => {

    const { fundExpBodyFilters, setFundExpBodyFilters, setUrlSearchPagParams } = useFundExpirationContext();
    const [minDate, setMinDate] = useState<Date>();
    const [maxDate, setMaxDate] = useState<Date>();

    const { control, formState: { errors, isValid }, handleSubmit, watch, setValue } = useForm<FundExpFilterSchema>({
        defaultValues: !!fundExpBodyFilters ? fundExpBodyFilters : INITIAL_VALUES_FUNDEXPIRATION_FILTERS,
        mode: "all",
        resolver: yupResolver(fundExpirationFilterSchema)
    });

    const watchAnio = watch("anio");
    const watchMes = watch("mes");

    const onSubmit = (data: FundExpFilterSchema) => {
        setFundExpBodyFilters(data)
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    }

    const handleRefreshTable = () => {
        queryClient.invalidateQueries({
            queryKey: ["getListFundExpirationConfig"]
        });
    }

    useEffect(() => {
        if (watchAnio) {
            setMinDate(new Date("01/01/" + watchAnio))
            setMaxDate(new Date("31/12/" + watchAnio))

            if (watchMes) {
                let month = watchMes.split("-")[1]
                setValue("mes", watchAnio + "-" + month);
            }
        }


    }, [watchAnio])

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        minDate, maxDate,
        handleRefreshTable
    }
}