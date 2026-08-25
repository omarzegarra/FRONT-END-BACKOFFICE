import { createContext, useContext, useState } from "react";
import { FundExpFilterSchema } from "../schema/fund-expiration.schema";
import { IPaginationParams } from "../../administrator/interface/setup-fund.interface";
import { INITIAL_VALUES_PAGINATION } from "modules/public-funds/const";
import { IFundExpAccountsResponse, IFundExpInfoViewResponse, IFundExpMainConfigDto } from "../interfaces/fund-expiration.interface";
import { IModals } from "@global/interface/modals.interface";
import { useModal } from "@global/hooks/useModal";

interface FundExpirationContextType {
    fundExpBodyFilters: FundExpFilterSchema;
    setFundExpBodyFilters: (t: FundExpFilterSchema) => void;
    urlSearchPagParams: IPaginationParams;
    setUrlSearchPagParams: (t: IPaginationParams) => void
    modalFormFundExp: IModals;
    modalManageAccFundExp: IModals;
    openModalManageAcc: () => void;
    urlPagParamsAccounts: IPaginationParams;
    setUrlPagParamsAccounts: (t: IPaginationParams) => void
    accountfundExpForm: IFundExpAccountsResponse;
    modalAccFundExpForm: IModals;
    openModalAccFundExpForm: (req: IFundExpAccountsResponse) => void;
    urlPagParamsMethods: IPaginationParams;
    setUrlPagParamsMethods: (t: IPaginationParams) => void
    urlPagParamsDecisions: IPaginationParams;
    setUrlPagParamsDecisions: (t: IPaginationParams) => void
    urlPagParamsAvaiFund: IPaginationParams;
    setUrlPagParamsAvaiFund: (t: IPaginationParams) => void
    modalFormAvailableFund: IModals;
    modalFormOptionPay: IModals;
    urlPagParamsFundExpConfig: IPaginationParams;
    setUrlPagParamsFundExpConfig: (t: IPaginationParams) => void;
    fundExpInfo: IFundExpInfoViewResponse;
    setFundExpInfo: (t: IFundExpInfoViewResponse) => void;
    modalFormFundExpMain: IModals;
    fundExpMainConfigRow: IFundExpMainConfigDto;
    setFundExpMainConfigRow: (t: IFundExpMainConfigDto) => void;
    fundProcessId: string;
    setFundProcessId: (t: string) => void;
    modalManageDecision: IModals;
}

const FundExpirationContext = createContext<FundExpirationContextType | null>(
    null,
);

export const FundExpirationProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {

    const [fundExpBodyFilters, setFundExpBodyFilters] = useState<FundExpFilterSchema>();
    const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [urlPagParamsAccounts, setUrlPagParamsAccountsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [urlPagParamsMethods, setUrlPagParamsMethodsRaw] = useState<IPaginationParams>({page: 1, size: 5});
    const [urlPagParamsDecisions, setUrlPagParamsDecisionsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [urlPagParamsAvaiFund, setUrlPagParamsAvaiFundsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [urlPagParamsFundExpConfig, setUrlPagParamsFundExpConfigRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [fundExpInfo, setFundExpInfo] = useState<IFundExpInfoViewResponse>(null);
    const [fundExpMainConfigRow, setFundExpMainConfigRow] = useState<IFundExpMainConfigDto>(null);
    const [fundProcessId, setFundProcessId] = useState<string>(null);

    const modalFormAvailableFund = useModal();
    const modalFormOptionPay = useModal();
    const modalFormFundExp = useModal();
    const modalFormFundExpMain = useModal();
    const modalManageDecision = useModal();

    const modalAccFundExpForm = useModal();
    const [accountfundExpForm, setAccountfundExpForm] = useState<IFundExpAccountsResponse>(null);

    const openModalAccFundExpForm = (req: IFundExpAccountsResponse) => {
        setAccountfundExpForm(req);
        modalAccFundExpForm.openModal();
    }

    const closeModalAccFundExpForm = () => {
        setAccountfundExpForm(null);
        modalAccFundExpForm.closeModal()
    }

    const modalManageAccFundExp = useModal();

    const openModalManageAcc = () => {
        modalManageAccFundExp.openModal();
    }

    const closeModalManageAcc = () => {
        modalManageAccFundExp.closeModal()
    }

    const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlPagParamsAccounts = (newData: Partial<IPaginationParams>) => {
        setUrlPagParamsAccountsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlPagParamsMethods = (newData: Partial<IPaginationParams>) => {
        setUrlPagParamsMethodsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlPagParamsDecisions = (newData: Partial<IPaginationParams>) => {
        setUrlPagParamsDecisionsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlPagParamsAvaiFund = (newData: Partial<IPaginationParams>) => {
        setUrlPagParamsAvaiFundsRaw(prev => ({ ...prev, ...newData }));
    };

    const setUrlPagParamsFundExpConfig = (newData: Partial<IPaginationParams>) => {
        setUrlPagParamsFundExpConfigRaw(prev => ({ ...prev, ...newData }));
    };

    return (
        <FundExpirationContext.Provider
            value={{
                fundExpBodyFilters,
                setFundExpBodyFilters,
                urlSearchPagParams,
                setUrlSearchPagParams,
                urlPagParamsAccounts,
                setUrlPagParamsAccounts,
                modalFormFundExp,
                modalManageAccFundExp: {
                    ...modalManageAccFundExp,
                    closeModal: closeModalManageAcc
                },
                openModalManageAcc,
                accountfundExpForm,
                modalAccFundExpForm: {
                    ...modalAccFundExpForm,
                    closeModal: closeModalAccFundExpForm
                },
                openModalAccFundExpForm,
                urlPagParamsMethods,
                setUrlPagParamsMethods,
                urlPagParamsDecisions,
                setUrlPagParamsDecisions,
                urlPagParamsAvaiFund,
                setUrlPagParamsAvaiFund,
                modalFormAvailableFund,
                modalFormOptionPay,
                urlPagParamsFundExpConfig,
                setUrlPagParamsFundExpConfig,
                fundExpInfo,
                setFundExpInfo,
                modalFormFundExpMain,
                fundExpMainConfigRow,
                setFundExpMainConfigRow,
                fundProcessId,
                setFundProcessId,
                modalManageDecision
            }}
        >
            {children}
        </FundExpirationContext.Provider>
    )
}


export const useFundExpirationContext = (): FundExpirationContextType => {
    const context = useContext(FundExpirationContext);
    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}