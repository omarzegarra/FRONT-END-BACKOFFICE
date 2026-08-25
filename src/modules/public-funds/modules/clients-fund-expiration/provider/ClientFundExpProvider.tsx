import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import { IPaginationParams } from "../../administrator/interface/setup-fund.interface";
import { INITIAL_VALUES_PAGINATION } from "modules/public-funds/const";
import { IClientDecisionResponse, IClientFundExpFiltersRequest, IClientFundExpirationResponse, ITotalValidationErrors } from "../interfaces/client-fundexp.interface";
import { IFundExpFullConfigResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface";
import { ProfileExpirationFund } from "../const";

interface ClientFundExpContextType {
    clientFundExpBodyFilters: IClientFundExpFiltersRequest;
    setClientFundExpBodyFilters: (t: IClientFundExpFiltersRequest) => void
    mainViewPaginationParams: IPaginationParams;
    setMainViewPaginationParams: (t: IPaginationParams) => void;
    selectedClientFundExp: IClientFundExpirationResponse | null;
    setSelectedClientFundExp: (t: IClientFundExpirationResponse | null) => void;
    currentFundProcess: IFundExpFullConfigResponse;
    setCurrentFundProcess: (t: IFundExpFullConfigResponse | null) => void;
    currentClientDecision: IClientDecisionResponse;
    setCurrentClientDecision: (t: IClientDecisionResponse | null) => void;
    validationErrors: ITotalValidationErrors[];
    setValidationErrors: React.Dispatch<React.SetStateAction<ITotalValidationErrors[]>>;
    profile: ProfileExpirationFund;
    selectedClientsToMigrate: IClientFundExpirationResponse[];
    toggleSelectClientToMigrate: (client: IClientFundExpirationResponse) => void;
    toggleSelectAllClientsToMigrate: (clients: IClientFundExpirationResponse[]) => void;
    resetSelectedClientsToMigrate: () => void;
}

const ClientFundExpContext = createContext<ClientFundExpContextType | null>(
    null,
);

const MAX_CLIENTS_TO_MIGRATE = 20;

export const ClientFundExpProvider = ({
    children,
    profile
}: {
    children: React.ReactNode;
    profile: ProfileExpirationFund
}) => {

    const [clientFundExpBodyFilters, setClientFundExpBodyFilters] = useState<IClientFundExpFiltersRequest>();
    const [mainViewPaginationParams, setMainViewPaginationParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [selectedClientFundExp, setSelectedClientFundExp] = useState<IClientFundExpirationResponse | null>(null);
    const [currentFundProcess, setCurrentFundProcess] = useState<IFundExpFullConfigResponse | null>(null);
    const [currentClientDecision, setCurrentClientDecision] = useState<IClientDecisionResponse>(null);
    const [validationErrors, setValidationErrors] = useState<ITotalValidationErrors[]>([]);
    const [selectedClientsToMigrate, setSelectedClientsToMigrate] = useState<IClientFundExpirationResponse[]>([]);

    const setMainViewPaginationParams = (newData: Partial<IPaginationParams>) => {
        setMainViewPaginationParamsRaw(prev => ({ ...prev, ...newData }));
    };

    const toggleSelectClientToMigrate = (client: IClientFundExpirationResponse) => {
        setSelectedClientsToMigrate((prev) => {
            const isSelected = prev.some((c) => c.clientManageId === client.clientManageId);
            if (isSelected) return prev.filter((c) => c.clientManageId !== client.clientManageId);

            if (prev.length >= MAX_CLIENTS_TO_MIGRATE) {
                toast.error(`Solo se pueden seleccionar hasta ${MAX_CLIENTS_TO_MIGRATE} registros a la vez.`);
                return prev;
            }

            return [...prev, client];
        });
    };

    const toggleSelectAllClientsToMigrate = (clients: IClientFundExpirationResponse[]) => {
        if (selectedClientsToMigrate.length > 0) {
            setSelectedClientsToMigrate([]);
            return;
        }

        if (clients.length > MAX_CLIENTS_TO_MIGRATE) {
            toast.warning(`Solo se pueden seleccionar hasta ${MAX_CLIENTS_TO_MIGRATE} registros a la vez.`);
        }

        setSelectedClientsToMigrate(clients.slice(0, MAX_CLIENTS_TO_MIGRATE));
    };

    const resetSelectedClientsToMigrate = () => {
        setSelectedClientsToMigrate([]);
    };

    return (
        <ClientFundExpContext.Provider
            value={{
                clientFundExpBodyFilters,
                mainViewPaginationParams,
                setMainViewPaginationParams,
                setClientFundExpBodyFilters,
                selectedClientFundExp,
                setSelectedClientFundExp,
                currentFundProcess,
                setCurrentFundProcess,
                currentClientDecision,
                setCurrentClientDecision,
                validationErrors,
                setValidationErrors,
                profile,
                selectedClientsToMigrate,
                toggleSelectClientToMigrate,
                toggleSelectAllClientsToMigrate,
                resetSelectedClientsToMigrate
            }}
        >
            {children}
        </ClientFundExpContext.Provider>
    )
}


export const useClientFundExpContext = (): ClientFundExpContextType => {
    const context = useContext(ClientFundExpContext);
    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}