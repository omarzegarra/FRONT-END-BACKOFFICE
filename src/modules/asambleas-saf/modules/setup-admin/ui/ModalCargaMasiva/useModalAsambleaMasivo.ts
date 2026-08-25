
import { useModal } from "@global/hooks/useModal";
import { useSetupAsambleaContext } from "../../provider/SetupAsambleaProvider";
import { useValidarCargaMasiva } from "../../hooks/useValidarCargaMasiva";
import { INITIAL_VALUES_PAGINATION, NAME_ASAMBLEA_TEMPLATE_XLS } from "../../const";
import { IPaginationParams } from "../../interface/setup-asamblea.interface";
import { useEffect, useRef, useState } from "react";
import { url } from "inspector";
import { formatAsambBasicInfoReqAdapter, formatAsambLogRespAdapter } from "../../adapter/setup-asambleas.adapter";
import { useCargarAsambleaMasivo } from "../../hooks/useCargarAsambleaMasivo";
import { useDownloadTemplateXls } from "../../hooks/useDownloadTemplateXls";


export const useModalAsambleaMasivo = () => {

    const modalMethods = useModal();
    const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const { listCargaMasivaPagnbl, setListCargaMasivaPagnbl, listCargaMasivaTotal, modalAsambleaMasivo } = useSetupAsambleaContext();

    const { isPendingUpload, isSuccess, mutateAsync } = useValidarCargaMasiva();
    const { saveAsambleaMasivo } = useCargarAsambleaMasivo()
    const { downloadAsamTemplate } = useDownloadTemplateXls()

    const isFirstRender = useRef(true);

    const handleUploadCarga = async (file: File) => {
        setUrlSearchPagParamsRaw(INITIAL_VALUES_PAGINATION)
        const formData = new FormData();
        formData.append("file", file);
        await mutateAsync(formData);
    }

    const handleDownloadTemplate = async () => {
        await downloadAsamTemplate(NAME_ASAMBLEA_TEMPLATE_XLS);
    }

    const onConfirmAction = async () => {

        await saveAsambleaMasivo(
            listCargaMasivaTotal.data
            .filter((a) => a.esCorrecto)
            .map((l) => formatAsambBasicInfoReqAdapter(l.asambleaDto))
        );

        modalMethods.closeModal();
    }

    const setUrlParamsTable = (data: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw((prev) => ({
            ...prev,
            ...data,
        }));
    };

    useEffect(() => {

        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        
        setListCargaMasivaPagnbl(
            formatAsambLogRespAdapter(listCargaMasivaTotal, urlSearchPagParams)
        )

    }, [urlSearchPagParams]);

    return {
        modalMethods,
        handleUploadCarga,
        isPendingUpload,
        isSuccess,
        listCargaMasivaPagnbl,
        setUrlParamsTable,
        urlSearchPagParams,
        onConfirmAction,
        handleDownloadTemplate
    };
}