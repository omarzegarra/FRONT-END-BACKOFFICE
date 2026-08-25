import { useModal } from "@global/hooks/useModal";
import { useQueryParamsMantenimientoStore } from "../../store/useQueryParamsMantenimientoStore";
import { useState } from "react";
import { getFideicomisoList, getFideicomisoListByCodemp } from "../../service/mantenimiento-fideicomiso.service";
import { useQuery } from "@tanstack/react-query";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";

export const useMantenimientoFideicomisoTable = () => {

    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const setUrlParams = useQueryParamsMantenimientoStore((state) => state.setUrlParams);
    const urlParams = useQueryParamsMantenimientoStore((state) => state.urlParams);
    const bodyRequest = useQueryParamsMantenimientoStore((state) => state.bodyRequest);

    const [idFideicomiso, setIdFideicomiso] = useState(null);
    const [fideicomisoCodigo, setFideicomisoCodigo] = useState(null);
    const [fideicomiso, setFideicomiso] = useState(null);

    const hasSearchedFideicomiso = Boolean(bodyRequest.companyCode);

    const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
        queryKey: ["get-fideicomiso-list", { urlParams, bodyRequest }],
        queryFn: async () => {
            const page = String((urlParams.page ?? 1) - 1);
            const size = String(urlParams.size ?? 20);

            let response;

            if (bodyRequest.companyCode) {
                response = await getFideicomisoListByCodemp(page, size, bodyRequest.companyCode);
            } else {
                response = await getFideicomisoList(page, size);
            }

            setTotalElements(response.lista?.totalElements ?? 0);
            setTotalPages(response.lista?.totalPages ?? 0);
            return response.lista?.content ?? [];
        },
        initialData: []
    });

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    const usuariosModalMethods = useModal();
    const validadoresModalMethods = useModal();
    const subirSherPointModalMethods = useModal();
    const subirArchivoModalMethods = useModal();

    const handleOpenUsuariosModal = (idFideicomiso: string) => {
        setIdFideicomiso(idFideicomiso);
        usuariosModalMethods.openModal();
    }

    const handleCloseMethodUsuario = () => {
		usuariosModalMethods.closeModal();
		setIdFideicomiso(null);
	};

    const handleOpenValidadorModal = (fideicomisoCodigo: string) => {
        setFideicomisoCodigo(fideicomisoCodigo);
        validadoresModalMethods.openModal();
    }

    const handleCloseMethodValidador = () => {
        validadoresModalMethods.closeModal();
        setFideicomisoCodigo(null);
    }

    const handleOpenSherPointModal = (fideicomiso: string) => {
        setFideicomiso(fideicomiso);
        subirSherPointModalMethods.openModal();
    }

    const handleCloseMethodSherPoint = () => {
        subirSherPointModalMethods.closeModal();
        setFideicomiso(null);
    }

    const handleOpenSubirArchivoModal = (fideicomiso: string) => {
        setFideicomiso(fideicomiso);
        subirArchivoModalMethods.openModal();
    }

    const handleCloseMethodSubirArchivo = () => {
        subirArchivoModalMethods.closeModal();
        setFideicomiso(null);
    }

    return {
        parentRef,
        virtualizer,
        usuariosModalMethods: {
            ...usuariosModalMethods,
            closeModal: handleCloseMethodUsuario,
            openModal: handleOpenUsuariosModal
        },
        validadoresModalMethods: {
            ...validadoresModalMethods,
            closeModal: handleCloseMethodValidador,
            openModal: handleOpenValidadorModal
        },
        subirSherPointModalMethods: {
            ...subirSherPointModalMethods,
            closeModal: handleCloseMethodSherPoint,
            openModal: handleOpenSherPointModal
        },
        subirArchivoModalMethods: {
            ...subirArchivoModalMethods,
            closeModal: handleCloseMethodSubirArchivo,
            openModal: handleOpenSubirArchivoModal
        },
        dataTable,
        isFetchingDataTable,
        totalPages,
        totalElements,
        ...urlParams,
        setUrlParams,
        idFideicomiso,
        handleOpenUsuariosModal,
        fideicomisoCodigo,
        fideicomiso,
        hasSearchedFideicomiso
    };
};