import { useModal } from "@global/hooks/useModal";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useQueries, useQuery } from "@tanstack/react-query";
import { descargarDocumento, detalleOperacionesFideicomiso, getOfficeOnlineUrl, listOperacionesFideicomiso } from "../../services/operaciones-fideicomiso.service";
import { IDocumentoList, IOperacionesFideicomisoResponse, OperacionesFideicomisoDetalle } from "../../interface/operaciones-fideicomiso.interface";
import { useState } from "react";
import { useOperacionesFideicomisoParams } from "../../store/useOperacionesFideicomisoParams";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useOperacionesFideicomisoTable = () => {

    const modalDetalleOperacionFideicomiso = useModal();
    const [operacionesFideicomisoSeleccionada, setOperacionesFideicomisoSeleccionada] = useState<OperacionesFideicomisoDetalle | null>(null);
    const setLoader = useLoaderStore((state) => state.setLoader);

    const urlParams = useOperacionesFideicomisoParams((state) => state.urlParams);
    const bodyRequest = useOperacionesFideicomisoParams((state) => state.bodyRequest);

    const modalVerBeneficiarios = useModal();
    const [urlBeneficiarios, setUrlBeneficiarios] = useState<string | null>(null);
    const [blobBeneficiarios, setBlobBeneficiarios] = useState<Blob | null>(null);

    const { data, isFetching: isFetchingLista } = useQuery({
        queryKey: ["operaciones-fideicomiso", bodyRequest.company, bodyRequest.estado],
        queryFn: async () => { 
            const raw = listOperacionesFideicomiso(Number(bodyRequest.estado), Number(bodyRequest.company))
            return (await raw).data;
        },
        enabled: !!bodyRequest.company && !!bodyRequest.estado,
    });

    const listaOperaciones = data ?? [];

    const detallesQueries = useQueries({
        queries: listaOperaciones.map((item) => ({
            queryKey: ["detalle-operacion-fideicomiso", item.instruccionId, item.fideicomisoId],
            queryFn: async () => {
                const raw = await detalleOperacionesFideicomiso(item.instruccionId, item.fideicomisoId)
                setLoader(false);
                return raw.data;
            },
            enabled: listaOperaciones.length > 0,
        })),
    });

    const dataTable = listaOperaciones.map((item, i) => ({
        ...item,
        cuentaCargo: detallesQueries[i]?.data?.numeroCuenta ?? "",
        bancoCargo: detallesQueries[i]?.data?.bancoCargo ?? "",
        documentId: detallesQueries[i]?.data?.documentoList[1]?.id?? 0,
        validadorId: detallesQueries[i]?.data?.validadorList.at(-1)?.documentoId,
        documentoList: detallesQueries[i]?.data?.documentoList ?? [],
    }));

    const isFetchingDataTable = isFetchingLista || detallesQueries.some((q) => q.isFetching);

    const totalElements = dataTable.length;
    const totalPages = 1;

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200
    });

    const handleSelectAll = () => {};

    const setUrlParams = useOperacionesFideicomisoParams((state) => state.setUrlParams);

    const size = urlParams.size;
    const page = urlParams.page;

    const handleDetalleOperacionFideicomiso = async (data: IOperacionesFideicomisoResponse) => {
        setLoader(true);
        const body: OperacionesFideicomisoDetalle = {
            nroTransaccion: data.instruccionId,
            estado: data.estadoNombre,
            fechaEmision: data.fechaEmision,
            fideicomiso: data.fideicomisoNombre,
            banco: data.bancoCargo,
            numeroCuenta: data.cuentaCargo,
            moneda: data.monedaNombre,
            monto: data.montoAprobado
        };   
        setOperacionesFideicomisoSeleccionada(body);
        modalDetalleOperacionFideicomiso.openModal();
        setLoader(false);
    };

    const handleVerBeneficiarios = async (instruccionId: number, i: number) => {
        setLoader(true);
        const documentoList = detallesQueries[i]?.data?.documentoList ?? [];
        const beneficiarioList = detallesQueries[i]?.data?.beneficiarioList ?? [];

        if (!beneficiarioList.length) {
            const fileFind = documentoList.find((doc) =>
                /\.(csv|xls|xlsx)$/i.test(doc.nombreOriginal)
            );

            if (!fileFind) {
                alert("No hay documento disponible");
                setLoader(false);
                return;
            }

            const officeUrl = getOfficeOnlineUrl(fileFind.id);
            setUrlBeneficiarios(officeUrl);
            modalVerBeneficiarios.openModal();
            setLoader(false);
        }
    };

    const handleDescargarDocumento = async (documentoId: number) => {
        setLoader(true);
        if (!documentoId) {
            console.error("El ID del documento es inválido");
            setLoader(false);
            return;
        }
        try {
            const response = await descargarDocumento(documentoId);
            const blob = new Blob([response.data], { type: "application/pdf" });
            const blobUrl = URL.createObjectURL(blob);
            window.open(blobUrl, "_blank");
        } catch (error) {
            console.error("Error al descargar el documento:", error);
        } finally {
            setLoader(false);
        }
    };

    const handleDescargarListaDocumentos = async (documentoList: IDocumentoList[]) => {
        setLoader(true);
        if (!Array.isArray(documentoList) || documentoList.length === 0) {
            console.error("La lista de documentos es inválida o está vacía");
            setLoader(false);
            return;
        }
        for (const doc of documentoList) {
            if (!doc?.id) {
                console.error("Documento inválido encontrado:", doc);
                continue;
            }
            if (doc.flagCartaInstruccion) continue;

            try {
                const response = await descargarDocumento(doc.id);
                const blob = new Blob([response.data], {
                    type: response.headers["content-type"] || "application/octet-stream"
                });
                const blobUrl = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = blobUrl;
                link.download = doc.nombreOriginal;
                document.body.appendChild(link);
                link.click();
                link.remove();
                URL.revokeObjectURL(blobUrl);
            } catch (error) {
                console.error("Error al descargar el documento:", error);
            }
        }
        setLoader(false);
    };

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        handleSelectAll,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        dataTable,
        modalDetalleOperacionFideicomiso,
        handleDetalleOperacionFideicomiso,
        operacionesFideicomisoSeleccionada,
        handleVerBeneficiarios,
        modalVerBeneficiarios,
        urlBeneficiarios,
        setUrlBeneficiarios,
        setBlobBeneficiarios,
        blobBeneficiarios,
        handleDescargarDocumento,
        handleDescargarListaDocumentos,
    };
};