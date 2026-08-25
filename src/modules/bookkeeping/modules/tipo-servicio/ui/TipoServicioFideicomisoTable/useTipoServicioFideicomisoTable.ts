import { useQuery } from "@tanstack/react-query";
import { actualizarEstadoTipoServicio, listTiposServiciosFideicomiso } from "../../service/tipo-servicio-fideicomiso.service";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useQueryParamsTipoServicioStore } from "../../store/useQueryParamsTipoServicioStore";
import { ITipoServicio } from "../../interface/tipo-servicio-fideicomiso.interface";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useModal } from "@global/hooks/useModal";
import { useState } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useTipoServicioFideicomisoTable = () => {

    const bodyRequest = useQueryParamsTipoServicioStore((state) => state.bodyRequest);

    const editModal = useModal();
    const [editData, setEditData] = useState<ITipoServicio | null>(null);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
        queryKey: ["get-tiposervicio-fideicomiso-list", { bodyRequest}],
        queryFn: async () => {
            setLoader(true);
            let response = await listTiposServiciosFideicomiso(bodyRequest.tipoServicioVode);
            setLoader(false);
            return response.data ?? [];
            
        },
        initialData: []
    });

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    const handleToggleEstado = async (row: ITipoServicio) => {
        const nuevoEstado = row.estado === 1 ? 0 : 1;

        queryClient.setQueryData(
            ["get-tiposervicio-fideicomiso-list", { bodyRequest }],
            (old: ITipoServicio[] | undefined) =>
                old?.map(item =>
                    item.id === row.id ? { ...item, estado: nuevoEstado } : item
                ) ?? []
        );

        try {
            await actualizarEstadoTipoServicio(row.id, nuevoEstado);
            toast.success("Estado actualizado correctamente");
        } catch (error) {
            queryClient.setQueryData(
                ["get-tiposervicio-fideicomiso-list", { bodyRequest }],
                (old: ITipoServicio[] | undefined) =>
                    old?.map(item =>
                        item.id === row.id ? { ...item, estado: row.estado } : item
                    ) ?? []
            );
            toast.error("Error al actualizar estado");
        }
    };

    const handleEdit = (row: ITipoServicio) => {
        setEditData(row);
        editModal.openModal();
    };

    const handleCloseEdit = () => {
        setEditData(null);
        editModal.closeModal();
    };

    return {
        parentRef,
        virtualizer,
        dataTable,
        isFetchingDataTable,
        handleToggleEstado,
        editModal,
        editData,
        handleEdit,
        handleCloseEdit
    };
}