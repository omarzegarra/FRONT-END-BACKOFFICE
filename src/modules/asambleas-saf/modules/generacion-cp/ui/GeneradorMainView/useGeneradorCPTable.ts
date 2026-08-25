import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetClienteCartasPoder } from "../../hooks/useGetClienteCartasPoder";
import { useGenerateCartaPoder } from "../../hooks/useGenerateCartaPoder";
import { IGenCartaPoderResp } from "../../interface/generador-cp.interface";
import { useDownloadCPGenerado } from "../../hooks/useDownloadCPGenerado";
import { useVerifyUserSAF } from "../../hooks/useVerifyUserSAF";

export const useGeneradorCPTable = () => {
    
    const { listClienteCartasPoder, isFetchingListClientesCP, totalElements, totalPages, urlSearchPagParams, setUrlSearchPagParams} = useGetClienteCartasPoder();
    const { downloadCartaPoder } = useDownloadCPGenerado();
    const { isUserSAF } = useVerifyUserSAF();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listClienteCartasPoder,
        estimateSize: 200,
    });

    

    const handleDownloadCP = (fileName: string) => {
        downloadCartaPoder(fileName);
    }

    return {
        parentRef,
        virtualizer,
        isFetchingListClientesCP,
        listClienteCartasPoder,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        handleDownloadCP,
        isUserSAF
    };
}