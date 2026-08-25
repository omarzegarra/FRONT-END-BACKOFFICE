import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows"
import { usePrefichaFideicomisoParams } from "../../store/usePrefichaFideicomisoParams";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useModal } from "@global/hooks/useModal";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { listAllPreClientes } from "modules/bookkeeping/modules/operaciones-fideicomiso/services/operaciones-fideicomiso.service";
import { IPreClienteTestRequest, IRolPreCliente, PreClienteRequest, PreClienteResponse } from "../../interface/pre-cliente-request.interface";
import { IPreClienteResponse } from "modules/bookkeeping/modules/operaciones-fideicomiso/interface/operaciones-fideicomiso.interface";
import { cambiarEstatusPreCliente, deletePreCliente, getPreCliente, getRolesPreCliente } from "../../service/preficha-fideicomiso.service";
import { useState } from "react";
import { toast } from "react-toastify";

export const usePrefichaFideicomisoTable = () => {

    const setUrlParams = usePrefichaFideicomisoParams((state) => state.setUrlParams);
    const setLoader = useLoaderStore((state) => state.setLoader);
    const urlParams = usePrefichaFideicomisoParams((state) => state.urlParams);
    const bodyRequest = usePrefichaFideicomisoParams((state) => state.bodyRequest);

    const rolesModal = useModal();
    const [rolesData, setRolesData] = useState<IRolPreCliente[]>([]);
    const [loadingRoles, setLoadingRoles] = useState(false);

    const modalEditPreficha = useModal();
    const modalDeletePreficha = useModal();
    const [prefichaToEdit, setPrefichaToEdit] = useState<PreClienteResponse | null>(null);
    const [prefichaToDelete, setPrefichaToDelete] = useState<PreClienteResponse | null>(null);
    const [isDeletingPreficha, setIsDeletingPreficha] = useState(false);

    const size = urlParams.size;
    const page = urlParams.page;
    const totalPages = 1;

    const modalNewRegistro = useModal();

    const queryClient = useQueryClient();

    const body: IPreClienteTestRequest = {
        numDoc: bodyRequest.numDocumento,
        nombre: bodyRequest.nombre,
        flagCliente: 1,
        codEst: bodyRequest.estado,
        // mensaje: "",
        // page: 0,
        // maxpage: 0,
        // openNuevo: false,
        // accesos: "",
        // openSnack: false,
        // snackMensaje: "",
        // snackClass: "",
        // snackIcon: "",
        // openDatos: false,
        // idctaDatos: 0,
        // openUpdStt: false,
        // opcAprobar: false 
    }

    const { data, isFetching: isFetchingDataTable} = useQuery({

        queryKey: ["preficha-fideicomiso", body, page, size],
        queryFn: async () => {
            setLoader(true);
            try {
                const raw = getPreCliente(page - 1, size, body)
                return (await raw).data;
            } finally {
                setLoader(false);
            }
        },
        enabled: !!bodyRequest.nombre || !!bodyRequest.numDocumento || !!bodyRequest.estado
    });

    const dataTable = data?? [];

    const totalElements = dataTable.length;

    const { parentRef } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200
    });

    const handleEditarPrefichaFideicomiso = async  (prefichaItem: PreClienteResponse) => {
        setPrefichaToEdit(prefichaItem);
        modalEditPreficha.openModal();
    }

    const handleEliminarPrefichaFideicomiso = async (prefichaItem: PreClienteResponse) => {
        setPrefichaToDelete(prefichaItem);
        modalDeletePreficha.openModal();
    };

    const handleViewRoles = async (codPer: number) => {
        setLoadingRoles(true);
        rolesModal.openModal();
        try {
            const response = await getRolesPreCliente(codPer);
            console.log("response roles:", response);
            setRolesData(response.body.lista ?? []);
        } catch (error) {
            toast.error("Error al obtener roles");
            console.error(error);
        } finally {
            setLoadingRoles(false);
        }
    };

    const handleToggleEstado = async (item: PreClienteResponse) => {
        console.log("item:", item);
        console.log("codPer:", item.codPer, "estado:", item.estado);
        const nuevoEstado = Number(item.estado) === 2 ? 1 : 2;

        // Actualiza localmente
        queryClient.setQueryData(
            ["preficha-fideicomiso", body, page, size],
            (old: PreClienteResponse[] | undefined) =>
                old?.map(row =>
                    row.codPer === item.codPer ? { ...row, estado: String(nuevoEstado) } : row
                ) ?? []
        );

        try {
            await cambiarEstatusPreCliente(item.codPer, nuevoEstado);
            toast.success("Estado actualizado correctamente");
        } catch (error) {
            // Revierte si falla
            queryClient.setQueryData(
                ["preficha-fideicomiso", body, page, size],
                (old: PreClienteResponse[] | undefined) =>
                    old?.map(row =>
                        row.codPer === item.codPer ? { ...row, estado: item.estado } : row
                    ) ?? []
            );
            toast.error("Error al actualizar estado");
        }
    };

    const handleConfirmEliminarPrefichaFideicomiso = async () => {
        if (!prefichaToDelete) return;

        setIsDeletingPreficha(true);
        setLoader(true);
        try {
            await deletePreCliente(prefichaToDelete.codPer);
            toast.success("Preficha eliminada correctamente");
            modalDeletePreficha.closeModal();
            setPrefichaToDelete(null);
            queryClient.invalidateQueries({ queryKey: ["preficha-fideicomiso"] });
        } catch (error) {
            toast.error("Error al eliminar la preficha");
            console.error(error);
        } finally {
            setIsDeletingPreficha(false);
            setLoader(false);
        }
    };

    return {
        parentRef,
        isFetchingDataTable,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        dataTable,
        modalNewRegistro,
        handleEditarPrefichaFideicomiso,
        handleEliminarPrefichaFideicomiso,
        rolesModal,
        rolesData,
        loadingRoles,
        handleViewRoles,
        handleToggleEstado,
        
        modalEditPreficha,
        modalDeletePreficha,
        prefichaToEdit,
        prefichaToDelete,
        isDeletingPreficha,
        handleConfirmEliminarPrefichaFideicomiso,
    }

}