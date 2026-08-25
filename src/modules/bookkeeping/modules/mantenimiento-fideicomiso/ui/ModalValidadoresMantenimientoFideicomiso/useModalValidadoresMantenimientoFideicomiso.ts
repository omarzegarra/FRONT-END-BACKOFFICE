import { yupResolver } from "@hookform/resolvers/yup"
import { useState } from "react";
import { useForm } from "react-hook-form"
import { validadorSchema, ValidadorSchemaType } from "../../schema/validador.schema";
import { IValidadoresFideicomisoRequest } from "../../interface/mantenimiento-fideicomiso.interface";
import { validadoresFideicomiso } from "../../service/mantenimiento-fideicomiso.service";
import { queryClient } from "@global/providers";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useModalValidadoresMantenimientoFideicomiso = (
    onClose?: () => void,
    fideicomisoCodigo?: number,
    open?: boolean
) => {

    const { control, handleSubmit, reset, formState: { isValid }} = useForm<ValidadorSchemaType>({
        resolver: yupResolver(validadorSchema),
        mode: "onChange",
        defaultValues: {
            cantidadValidadores: "",
            correo: ""
        }
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const onSubmit = async (data: ValidadorSchemaType) => {
        setLoader(true);
        try {
            const body: IValidadoresFideicomisoRequest = {
                cantValidadores: typeof data.cantidadValidadores === "object"? (data.cantidadValidadores as { value: number}).value: Number(data.cantidadValidadores),
                correoUsuarioExt: data.correo,
                fideicomisoCodigo: String(fideicomisoCodigo)
            };
            const response = await validadoresFideicomiso(body);

            if (response.status === false) {
                console.error(response.message);
                toast.error(response.message);
                return;
            }

            reset();
            toast.success("Validador registrado correctamente");
        } catch (error) {
            console.error("Error al registrar: ", error);
        } finally {
            setLoader(false);
        }
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        isSubmitting
    }
}