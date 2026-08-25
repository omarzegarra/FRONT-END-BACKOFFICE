import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { filterPrefichaFideicomisoSchema, FilterPrefichaFideicomisoSchema } from "../../schema/filter-preficha-fideicomiso.schema";
import { usePrefichaFideicomisoParams } from "../../store/usePrefichaFideicomisoParams";
import { useModal } from "@global/hooks/useModal";
import { getPreCliente } from "../../service/preficha-fideicomiso.service";
import { mapToPreClienteRequest } from "../../interface/pre-cliente-request.interface";

export const useFilterBoxPrefichaFideicomiso = () => {

    const modalNuevaPrefichaFideicomiso = useModal();
    const setBodyRequest = usePrefichaFideicomisoParams((state) => state.setBodyRequest);

    const { control, handleSubmit, reset } = useForm<FilterPrefichaFideicomisoSchema>({
        resolver: yupResolver(filterPrefichaFideicomisoSchema),
        defaultValues: {
            numDocumento: "",
            nombre: "",
            estado: "" 
        }
    });

    const onSubmit = async (data: FilterPrefichaFideicomisoSchema) => {
        setBodyRequest({
            numDocumento: data.numDocumento || undefined,
            nombre: data.nombre || undefined,
            estado: data.estado || undefined
        });
    };

    const handleClean = () => {
        reset();
        setBodyRequest({ 
            numDocumento: undefined,
            nombre: undefined,
            estado: undefined
        });
    }

    const handleNuevo = async () => {
        modalNuevaPrefichaFideicomiso.openModal();
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleClean,
        handleNuevo,
        modalNuevaPrefichaFideicomiso
    }
}