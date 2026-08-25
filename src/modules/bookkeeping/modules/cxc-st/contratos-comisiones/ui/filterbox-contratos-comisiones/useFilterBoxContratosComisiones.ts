import { useModal } from "@global/hooks/useModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { usePatrimonios } from "modules/bookkeeping/modules/dinamica-contable/hooks/usePatrimonios";
import { useForm } from "react-hook-form"
import { contratosComisionesSchema, ContratosComisionesSchema } from "../../schema/contratos-comisiones.schema";
import { FILTERS_CONTRATOS_COMISIONES_DEFAULT } from "../../const";
import { useContratosComisionesParams } from "../../store/useContratosComisionesParams";
import { useClientes } from "../../hooks/useClientes";

export const useFilterBoxContratosComisiones = () => {

    const { control, handleSubmit, formState: { isValid }, reset, watch } = useForm<ContratosComisionesSchema>({
        resolver: yupResolver(contratosComisionesSchema),
        defaultValues: {
            ...FILTERS_CONTRATOS_COMISIONES_DEFAULT
        }
    });

    const applyFilters = useContratosComisionesParams((state) => state.applyFilters);
    const resetState = useContratosComisionesParams((state) => state.resetState);

    const nuevoContratoModal = useModal();

    const {
        clientesList,
        filteredCliente,
        searchClientes,
        handleSearchCliente,
        isFetchingClientes,
        rawClientes
    } = useClientes();

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        rawPatrimonios
    } = usePatrimonios();

    const estado = [
        { label: "REGISTRADO", value: "REGISTRADO" },
        { label: "APROBADO", value: "Aprobado por Legal" },
        { label: "PROCESO", value: "En proceso de firma" }
    ]

    const handleClean = () => {
        const defaultValues = {
            ...FILTERS_CONTRATOS_COMISIONES_DEFAULT
        };
        reset(defaultValues);
        resetState();
    };

    const onSubmit = (data: ContratosComisionesSchema) => {
        applyFilters(data);
    }

    return {
        nuevoContratoModal,
        handleSubmit: handleSubmit(onSubmit),
        control,
        searchClientes,
        filteredCliente,
        clientesList,
        handleSearchCliente,
        isFetchingClientes,
        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        estado,
        handleClean
    }
}