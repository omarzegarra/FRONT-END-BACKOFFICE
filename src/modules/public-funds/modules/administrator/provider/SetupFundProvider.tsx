import { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_VALUES_URL, REGIMEN_TYPE, SETUP_TAB } from "../const/SetupFundConst";
import { IAgentsOtherConfigResp, IColocAgentsResp, ICommissionResp, IGeneralConfigResp, IOtherConfigResp, IPaginationParams } from "../interface/setup-fund.interface";
import { useGetColocAgents } from "../hooks/useGetColocAgents";
import { IModals } from "@global/interface/modals.interface";
import { useModal } from "@global/hooks/useModal";

interface SetupFundContextType {
    setupTabValue: string,
    setSetupTabValue: (t: string) => void,
    regimeType: string,
    setRegimeType: (t: string) => void
    urlSearchPagParams: IPaginationParams,
    setUrlSearchPagParams: (t: IPaginationParams) => void,
    colocAgents: IColocAgentsResp[],
    urlSearchPagParams2: IPaginationParams,
    setUrlSearchPagParams2: (t: IPaginationParams) => void,
    urlSearchPagParams3: IPaginationParams,
    setUrlSearchPagParams3: (t: IPaginationParams) => void,
    genConfigFundRequest: IGeneralConfigResp;
    modalGenConfigForm: IModals;
    openModalGenConfigForm: (req: IGeneralConfigResp) => void;
    commConfigFundRequest: ICommissionResp
    modalCommConfigForm: IModals;
    openModalCommConfigForm: (req: ICommissionResp) => void;
    //otherConfigFundRequest: IOtherConfigResp;
    agentColByFundReq: IAgentsOtherConfigResp;
    modalAgentsConfigForm: IModals;
    openModalAgentsConfigForm: (agentFundReq: IAgentsOtherConfigResp) => void;
}

const SetupFundContext = createContext<SetupFundContextType | null>(
    null,
);

export const SetupFundProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [setupTabValue, setSetupTabValue] = useState<string>(SETUP_TAB.GENERAL_CONFIG.ID);
    const [regimeType, setRegimeType] = useState<string>(REGIMEN_TYPE.ALL.ID);
    const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_URL);
    const [urlSearchPagParams2, setUrlSearchPagParamsRaw2] = useState<IPaginationParams>(INITIAL_VALUES_URL);
    const [urlSearchPagParams3, setUrlSearchPagParamsRaw3] = useState<IPaginationParams>(INITIAL_VALUES_URL);

    const { colocAgents } = useGetColocAgents();

    const modalGenConfigForm = useModal();
    const [genConfigFundRequest, setGenConfigFundRequest] = useState<IGeneralConfigResp>(null);

    const openModalGenConfigForm = (req: IGeneralConfigResp) => {
        setGenConfigFundRequest(req);
        modalGenConfigForm.openModal();
    }

    const closeModalGenConfigForm = () => {
        setGenConfigFundRequest(null);
        modalGenConfigForm.closeModal()
    }

    const modalCommConfigForm = useModal();
    const [commConfigFundRequest, setCommConfigFundRequest] = useState<ICommissionResp>(null);

    const openModalCommConfigForm = (req: ICommissionResp) => {
        setCommConfigFundRequest(req);
        modalCommConfigForm.openModal();
    }

    const closeModalCommConfigForm = () => {
        setCommConfigFundRequest(null);
        modalCommConfigForm.closeModal()
    }

    const modalAgentsConfigForm = useModal();
    const [agentColByFundReq, setAgentColByFundReq] = useState<IAgentsOtherConfigResp>(null);

    const openModalAgentsConfigForm = (agentFundReq: IAgentsOtherConfigResp) => {
        setAgentColByFundReq(agentFundReq);
        modalAgentsConfigForm.openModal();
    }

    const closeModalAgentsConfigForm = () => {
        setAgentColByFundReq(null);
        modalAgentsConfigForm.closeModal()
    }

    const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlSearchPagParams2 = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw2(prev => ({ ...prev, ...newData }));
    };

    const setUrlSearchPagParams3 = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw3(prev => ({ ...prev, ...newData }));
    };

    return (
        <SetupFundContext.Provider
            value={{
                setupTabValue,
                setSetupTabValue,
                regimeType,
                setRegimeType,
                urlSearchPagParams,
                setUrlSearchPagParams,
                colocAgents,
                urlSearchPagParams2,
                setUrlSearchPagParams2,
                urlSearchPagParams3,
                setUrlSearchPagParams3,
                genConfigFundRequest,
                modalGenConfigForm: {
                    ...modalGenConfigForm,
                    closeModal: closeModalGenConfigForm
                },
                openModalGenConfigForm,
                commConfigFundRequest,
                modalCommConfigForm: {
                    ...modalCommConfigForm,
                    closeModal: closeModalCommConfigForm
                },
                openModalCommConfigForm,
                agentColByFundReq,
                modalAgentsConfigForm: {
                    ...modalAgentsConfigForm,
                    closeModal: closeModalAgentsConfigForm
                },
                openModalAgentsConfigForm
            }}
        >
            {children}
        </SetupFundContext.Provider>
    )
}

export const useSetupFundContext = (): SetupFundContextType => {
    const context = useContext(SetupFundContext);

    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}