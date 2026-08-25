import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { useQueryParamsTransferStore } from "modules/transferencias/store/useQueryParamsTransferStore";
import { FiltersBoxTransProps } from "modules/transferencias/interfaces/filter-box-trans.interface";
import { formatAdapterBodyTrans } from "modules/transferencias/adapter/format-body-trans.adapter";
import { formatDateFormTrans } from "modules/transferencias/utils/formatDateFormatTrans";
import { useCodCliente } from "modules/transferencias/hooks/useCodCliente";

export const useFilterTransferenciaBox = () => {
    const [seachCustomer, setSeachCustomer] = useState("");
    const [searchRequired, setSearchRequired] = useState("");

    const setLoader = useLoaderStore((state) => state.setLoader);

    const bodyRequest = useQueryParamsTransferStore((state) => state.bodyRequest);
    const urlParams = useQueryParamsTransferStore((state) => state.urlParams);
    const setUrlParams = useQueryParamsTransferStore(
        (state) => state.setUrlParams
    );

    const setBodyRequest = useQueryParamsTransferStore(
        (state) => state.setBodyRequest
    );

    const {
        codcli,
        fechaInicio,
        fechaFinal,
        idTransaccion,
    } = bodyRequest;

    const { control, handleSubmit, watch, reset } = useForm<FiltersBoxTransProps>({
        defaultValues: {
            codigoCliente: "",
            dateStart: "",
            dateEnd: "",
            idTransaccion: "",
        },
    });

    const dateStart = watch("dateStart");
    const watchAllFields = watch();

    const { dataCustomers, isFetchingCustomers } = useCodCliente(
        '21',
        seachCustomer
    );

    const onSubmit = (data: FiltersBoxTransProps) => {
        const newParams = formatAdapterBodyTrans(data);
        setBodyRequest(newParams);
        setUrlParams({ page: 1 });
    };

    useEffect(() => {
        reset({
            codigoCliente: codcli ? codcli.toString() : "",
            dateStart: fechaInicio ? formatDateFormTrans(fechaInicio) : "",
            dateEnd: fechaFinal ? formatDateFormTrans(fechaFinal) : "",
            idTransaccion: idTransaccion ? idTransaccion.toString() : "",
        });
    }, [
        codcli,
        fechaInicio,
        fechaFinal,
        idTransaccion,
    ]);

    return {
        control,
        handleSubmit,
        onSubmit,
        dataCustomers,
        isFetchingCustomers,
        setSeachCustomer,
        seachCustomer,
        setSearchRequired,
        dateStart,
        watchAllFields,
    };
};
