import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ejecutarMotorContableSchema, EjecutarMotorContableSchema } from "../../schema/ejecutar-motor-contable.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMonedas } from "modules/bookkeeping/modules/dinamica-contable/hooks/useMonedas";
import { registrarMovimientoContable } from "../../service/movimientos-contables.service";
import { toast } from "react-toastify";
import { useTransacciones } from "modules/bookkeeping/modules/dinamica-contable/hooks/useTransacciones";
import { MODAL_EJECUTAR_MOTOR_CONTABLE_DEFAULT } from "../../const";

export const useModalEjecutarMotorContable = (
    patrimonio: string,
    open: boolean,
    onClose: () => void,
    initialValues?: Partial<EjecutarMotorContableSchema>
) => {

    const queryClient = useQueryClient();
    const [ errorMessage, setErrorMessage ] = useState("");

    const {
        control,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { isValid }
    } = useForm<EjecutarMotorContableSchema>({
        resolver: yupResolver(ejecutarMotorContableSchema),
        mode: "onChange",
        defaultValues: {
            ...MODAL_EJECUTAR_MOTOR_CONTABLE_DEFAULT
        }
    });

    const monedaSeleccionada = watch("moneda");

    useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            ...MODAL_EJECUTAR_MOTOR_CONTABLE_DEFAULT,
            patrimonio,
            ...initialValues
        });
        setErrorMessage("");
    }, [ open, patrimonio, reset ]);

    useEffect(() => {
        if (monedaSeleccionada === "1") {
            setValue("tipoCambio", 1, { shouldValidate: true });
        }
    }, [ monedaSeleccionada, setValue ]);

    const {
        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones
    } = useTransacciones(patrimonio);

    const {
        monedasList,
        isFetchingMonedas
    } = useMonedas();

    const { mutate, isPending } = useMutation({
        mutationFn: registrarMovimientoContable,
        onSuccess: (response) => {
            const numero = String(response.data.numberComprobante).padStart(6, "0");

            toast.success(`Comprobante ${ numero } generado`);
            queryClient.invalidateQueries({ queryKey: ["get-movimientos-contables"] });
            onClose();
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || error?.message || "No se puede ejecuatar el motor contable";

            setErrorMessage(message);
        }
    });

    const onSubmit = (data: EjecutarMotorContableSchema) => {
        setErrorMessage("");

        const trxCodigo = Number(String(data.transaccion).split("|")[0]);
        const trx = transaccionList.find((item: any) => item.value === data.transaccion);

        mutate({
            patrimonio: data.patrimonio,
            trxCodigo,
            trxNombre: trx?.descripcion?? trx?.label?? "",
            moneda: Number(data.moneda),
            monto: Number(data.monto),
            referencia: Number(data.referencia),
            descripcion: data.descripcion,
            tipoCambio: Number(data.tipoCambio)
        });
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        isPending,
        errorMessage,

        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,

        monedasList,
        isFetchingMonedas
    }

}