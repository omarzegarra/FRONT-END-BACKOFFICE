import { QuorumReqSchema } from "../schema/quorum.schema";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";
import { useContext, useState, createContext } from "react";

interface QuorumContextType {
    urlSearchPagParams: IPaginationParams,
    setUrlSearchPagParams: (t: IPaginationParams) => void,
    quorumFilterBody: QuorumReqSchema,
    setQuorumFilterBody: (t: QuorumReqSchema) => void
}

const QuorumContext = createContext<QuorumContextType | null>(
    null,
);

export const QuorumProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
    const [quorumFilterBody, setQuorumFilterBody] = useState<QuorumReqSchema>();

    const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
        setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
    };

    return (
        <QuorumContext.Provider
            value={{
                urlSearchPagParams,
                setUrlSearchPagParams,
                quorumFilterBody,
                setQuorumFilterBody                
            }}
        >
            {children}
        </QuorumContext.Provider>
    )
}

export const useQuorumContext = (): QuorumContextType => {
    const context = useContext(QuorumContext);

    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}