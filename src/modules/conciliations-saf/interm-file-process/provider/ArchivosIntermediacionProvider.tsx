import { createContext, useContext, useState } from "react";
import { SETUP_TAB } from "../const";

interface ArchivosIntermediacionContextType {
    setupTabValue: string,
    setSetupTabValue: (t: string) => void,
}

const ArchivosIntermediacionContext = createContext<ArchivosIntermediacionContextType | null>(
    null,
);

export const ArchivosIntermediacionProvider = ({
    children
}: {
    children: React.ReactNode
}) => {
    const [setupTabValue, setSetupTabValue] = useState<string>(SETUP_TAB.CARGA_INICIAL.ID);
    
    return (
        <ArchivosIntermediacionContext.Provider
            value={{
                setupTabValue,
                setSetupTabValue
            }}
        >
            {children}
        </ArchivosIntermediacionContext.Provider>
    )
}

export const useArchivosIntContext = () => {
    const context = useContext(ArchivosIntermediacionContext);

    if (!context) {
        throw new Error(
            'useArchivosIntContext must be used within a ArchivosIntermediacionProvider',
        );
    }
    return context;
}