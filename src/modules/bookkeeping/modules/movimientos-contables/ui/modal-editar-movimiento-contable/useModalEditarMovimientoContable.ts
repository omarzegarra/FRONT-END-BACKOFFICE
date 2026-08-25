import { useEffect, useState } from "react";
import { IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { editarMovimientoContableSchema, EditarMovimientoContableSchema } from "../../schema/editar-movimiento-contable.schema.ts";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { actualizarMovimientoContable } from "../../service/movimientos-contables.service";

const DEFAULT_VALUES: EditarMovimientoContableSchema = {
    comprobante: 0,
    contador: 0,
    cuentaContable: "",
    nombreCuenta: "",
    monto: 0,
    debitoCredito: "D",
    tipoCambio: 0,
    montoME: 0,
    descripcion: "",
    referencia: 0,
    fecha: "",
    ano: 0,
    mes: 0,
    dia: 0,
    usuario: "",
    moneda: 0
};

interface Params {
    open: boolean;
    onClose: () => void;
    movimiento: IMovimientosContablesItem | null;
    patrimonio: string;
}

export const useModalEditarMovimientoContable = ({
    open,
    onClose,
    movimiento,
    patrimonio
}: Params) => {
    const [errorMessage, setErrorMessage] = useState("");
    const queryClient = useQueryClient();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isValid }
    } = useForm<EditarMovimientoContableSchema>({
        resolver: yupResolver(editarMovimientoContableSchema),
        mode: "onChange",
        defaultValues: DEFAULT_VALUES
    });

    useEffect(() => {
        if (!open || !movimiento) return;

        reset({
            comprobante: movimiento.comprobante,
            contador: movimiento.contador,
            cuentaContable: movimiento.cuentaContable,
            nombreCuenta: movimiento.descripcion ?? "",
            monto: movimiento.monto,
            debitoCredito: movimiento.debitoCredito === "H" ? "H" : "D",
            tipoCambio: movimiento.tipoCambio,
            montoME: movimiento.montoME,
            descripcion: movimiento.descripcion,
            referencia: movimiento.referencia,
            fecha: `${movimiento.dia}/${movimiento.mes}/${movimiento.ano}`,
            ano: movimiento.ano,
            mes: movimiento.mes,
            dia: movimiento.dia,
            usuario: movimiento.usuario,
            moneda: movimiento.monto
        });

        setErrorMessage("");
    }, [open, movimiento, reset]);

    const { mutate, isPending } = useMutation({
        mutationFn: actualizarMovimientoContable,
        onSuccess: (response) => {
            toast.success(response.data.mensaje);
             queryClient.invalidateQueries({
                queryKey: ["get-movimientos-contables"]
            });
            onClose();
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || error?.message || "Ocurrió un error al actualizar el movimiento.";
            setErrorMessage(message);
        }
    });

    const onSubmit = (data: EditarMovimientoContableSchema) => {
        if (!movimiento) return;
        setErrorMessage("");

         mutate({
            patrimonio: patrimonio,
            comprobante: data.comprobante,
            contador: data.contador,
            cuentaContable: data.cuentaContable,
            descripcion: data.nombreCuenta,
            dia: data.dia,
            mes: data.mes,
            ano: data.ano,
            moneda: data.moneda !== null ? Number(data.moneda) : undefined,
            tipoCambio: data.tipoCambio !== null ? Number(data.tipoCambio) : undefined,
        });
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        errorMessage,
        isPending
    };
};