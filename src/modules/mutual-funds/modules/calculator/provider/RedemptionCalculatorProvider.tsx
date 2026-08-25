import { createContext, useContext, useState } from "react";

interface RedemptionCalculatorProviderContextType {
}

const RedemptionCalculatorContext = createContext<RedemptionCalculatorProviderContextType | null>(
    null,
);

export const RedemptionCalculatorProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {

    return (
        <RedemptionCalculatorContext.Provider
            value={{
              
            }}
        >
            {children}
        </RedemptionCalculatorContext.Provider>
    )
}

export const useRedemptionCalculatorContext = (): RedemptionCalculatorProviderContextType => {
    const context = useContext(RedemptionCalculatorContext);
    if(!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}