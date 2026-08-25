import { createContext, useContext, useState } from "react";
import { IAsambleaBasicInfo, IAsambleaFiltersReq, IAsambleaLogResp, IAsambleaViewResp, IPaginationParams } from "../interface/setup-asamblea.interface";
import { INITIAL_VALUES_PAGINATION, INITIAL_VALUES_SETUPASAMBLEA_FILTERS } from "../const";
import { formatAsambFilterReqAdapter } from "../adapter/setup-asambleas.adapter";
import { IModals } from "@global/interface/modals.interface";
import { useModal } from "@global/hooks/useModal";
import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";

interface SetupAsambleaContextType {
    urlSearchPagParams: IPaginationParams,
    setUrlSearchPagParams: (t: IPaginationParams) => void,
    asambleaFilterBody: IAsambleaFiltersReq,
    setAsambleaFilterBody: (t: IAsambleaFiltersReq) => void,
    modalAsambleaMasivo: IModals;
    openModalAsambleaMasivo: () => void,
    modalAsambleaForm: IModals,
    openModalAsambleaForm: (r: IAsambleaBasicInfo) => void,
    asambleaFormValue: IAsambleaBasicInfo,
    listCargaMasivaTotal: BaseResponse<IAsambleaLogResp[]>,
    setListCargaMasivaTotal: (t: BaseResponse<IAsambleaLogResp[]>) => void,
    listCargaMasivaPagnbl: BaseResponsePaginated<IAsambleaLogResp>,
    setListCargaMasivaPagnbl: (t: BaseResponsePaginated<IAsambleaLogResp>) => void,
    modalFinalAsambleaForm: IModals,
    openModalFinalAsambleaForm: (r: IAsambleaViewResp) => void
    asambleaFinalFormValue: IAsambleaViewResp
}

const SetupAsambleaContext = createContext<SetupAsambleaContextType | null>(
    null,
);

export const SetupAsambleaProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [asambleaFilterBody, setAsambleaFilterBody] = useState<IAsambleaFiltersReq>(formatAsambFilterReqAdapter(INITIAL_VALUES_SETUPASAMBLEA_FILTERS));
    
    const modalAsambleaMasivo = useModal();
    const modalAsambleaForm = useModal();
    const modalFinalAsambleaForm = useModal();
    
    const [asambleaFormValue, setAsambleaFormValue] = useState<IAsambleaBasicInfo>(null);
        const [asambleaFinalFormValue, setAsambleaFinalFormValue] = useState<IAsambleaViewResp>(null);

    const [listCargaMasivaPagnbl, setListCargaMasivaPagnbl] = useState<BaseResponsePaginated<IAsambleaLogResp>>();
    const [listCargaMasivaTotal, setListCargaMasivaTotal] = useState<BaseResponse<IAsambleaLogResp[]>>();

    const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
    };

    const openModalAsambleaMasivo = () => {
        modalAsambleaMasivo.openModal();
    }
    const closeModalAsambleaMasivo = () => {
        modalAsambleaMasivo.closeModal()
    }

    const openModalAsambleaForm = (req: IAsambleaBasicInfo) => {
        setAsambleaFormValue(req);
        modalAsambleaForm.openModal();
    }

    const closeModalAsambleaForm = () => {
        setAsambleaFormValue(null);
        modalAsambleaForm.closeModal()
    }

    const openModalFinalAsambleaForm = (req: IAsambleaViewResp) => {
        setAsambleaFinalFormValue(req);
        modalFinalAsambleaForm.openModal();
    }
    const closeModalFinalAsambleaForm = () => {
        setAsambleaFinalFormValue(null);
        modalFinalAsambleaForm.closeModal()
    }

    return (
        <SetupAsambleaContext.Provider
            value={{
                urlSearchPagParams,
                setUrlSearchPagParams,
                asambleaFilterBody,
                setAsambleaFilterBody,
                modalAsambleaMasivo: {
                    ...modalAsambleaMasivo,
                    closeModal: closeModalAsambleaMasivo
                },
                openModalAsambleaMasivo,
                listCargaMasivaPagnbl,
                setListCargaMasivaPagnbl,
                listCargaMasivaTotal,
                setListCargaMasivaTotal,
                asambleaFormValue,
                modalAsambleaForm: {
                    ...modalAsambleaForm,
                    closeModal: closeModalAsambleaForm
                },
                openModalAsambleaForm,
                modalFinalAsambleaForm: {
                    ...modalFinalAsambleaForm,
                    closeModal: closeModalFinalAsambleaForm
                },
                openModalFinalAsambleaForm,
                asambleaFinalFormValue
            }}
        >
            {children}
        </SetupAsambleaContext.Provider>
    )
}

export const useSetupAsambleaContext = (): SetupAsambleaContextType => {
    const context = useContext(SetupAsambleaContext);

    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}