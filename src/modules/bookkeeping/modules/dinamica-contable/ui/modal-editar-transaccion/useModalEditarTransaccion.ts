import { useForm } from "react-hook-form";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editarTransaccion } from "../../service/dinamica-contable.service";
import { toast } from "react-toastify";

interface EditarForm {
    descripcion: string;
}

export const useModalEditarTransaccion = (
    transaccion: IDinamicaTransaccionItem,
    patrimonio: string,
    onSuccess: (trx: number, descripcion: string) => void
) => {
    const { control, handleSubmit, reset } = useForm<EditarForm>({
        defaultValues: { descripcion: transaccion.descripcion }
    });

    const queryClient = useQueryClient();

    useEffect(() => {
        reset({ descripcion: transaccion.descripcion });
    }, [transaccion, reset]);

    const { mutate, isPending } = useMutation({
        mutationKey: ["editar-transaccion", transaccion.trx],
        mutationFn: (data: EditarForm) => editarTransaccion(transaccion.trx, patrimonio, data.descripcion),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
            toast.success("Nombre actualizado correctamente");
            onSuccess(transaccion.trx, variables.descripcion);
        },
        onError: (error: any) => {
            toast.error(error?.data || "Error al editar la transacción");
        },
    });

    return {
        control,
        handleSubmit: handleSubmit((data) => mutate(data)),
        isPending,
    };
};