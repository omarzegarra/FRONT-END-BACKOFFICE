import { createContext, useContext, useState } from "react";
import { SETUP_TAB } from "../const";

interface ConciliarCavaliContextType {
    setupTabValue: string,
    setSetupTabValue: (t: string) => void,
}

const ConciliarCavaliContext = createContext<ConciliarCavaliContextType | null>(
    null,
);

export const ConciliarCavaliProvider = ({
    children
}: {
    children: React.ReactNode
}) => {
    const [setupTabValue, setSetupTabValue] = useState<string>(SETUP_TAB.DETALLADO.ID);
    
    return (
        <ConciliarCavaliContext.Provider
            value={{
                setupTabValue,
                setSetupTabValue
            }}
        >
            {children}
        </ConciliarCavaliContext.Provider>
    )
}

export const useConciliarCavaliContext = () => {
    const context = useContext(ConciliarCavaliContext);

    if (!context) {
        throw new Error(
            'useConciliarCavaliContext must be used within a ConciliarCavaliProvider',
        );
    }
    return context;
}