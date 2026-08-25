import { yupResolver } from "@hookform/resolvers/yup"
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import { tipoServicioEditSchema, tipoServicioSchema, TipoServicioSchemaType } from "../../schema/tipo-servicio.schema";
import { useQueryClient } from "@tanstack/react-query";
import { actualizarTipoServicio, crearTipoServicio } from "../../service/tipo-servicio-fideicomiso.service";
import { toast } from "react-toastify";
import { ITipoServicio } from "../../interface/tipo-servicio-fideicomiso.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useModalNuevoTipoServicio = (
    onClose?: () => void,
    open?: boolean,
    editData?: ITipoServicio | null
) => {

    const isEdit = !!editData;

    const { control, handleSubmit, reset, formState: { isValid }} = useForm<TipoServicioSchemaType>({
        resolver: yupResolver(isEdit ? tipoServicioEditSchema : tipoServicioSchema),
        mode: "onChange",
        defaultValues: {
            nombreTipoServicio: "",
            nombreEmpresa: "",
            ruc: ""
        }
    });

    const queryClient = useQueryClient();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const setLoader = useLoaderStore((state) => state.setLoader);

    useEffect(() => {
        if (open && editData) {
            reset({
                nombreTipoServicio: editData.nombre ?? "",
                nombreEmpresa: "",
                ruc: ""
            });
        } else if (!open) {
            reset({
                nombreTipoServicio: "",
                nombreEmpresa: "",
                ruc: ""
            });
        }
    }, [open, editData, reset]);

    const onSubmit = async (data: TipoServicioSchemaType) => {
        setLoader(true);
        setIsSubmitting(true);
        try {
            if (editData) {
                await actualizarTipoServicio(editData.id, {
                    nombre: data.nombreTipoServicio
                });
                toast.success("Tipo de servicio actualizado correctamente");
            } else {
                await crearTipoServicio({
                    nombre: data.nombreTipoServicio,
                    subTipos: [{ nombre: data.nombreEmpresa, ruc: data.ruc }]
                });
                toast.success("Tipo de servicio registrado correctamente");
            }
            queryClient.invalidateQueries({ queryKey: ["get-tiposervicio-fideicomiso-list"] });
            reset();
            onClose?.();
        } catch (error) {
            toast.error("Error al registrar tipo de servicio");
            console.error(error);
        } finally {
            setLoader(false);
            setIsSubmitting(false);
        }
    };

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        isValid,
        isSubmitting
    }
}