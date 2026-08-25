import { createContext, useContext, useState } from "react";
import { IGetSimulatorResponse, IGetTotalScheduleResponse, ISimulatorFilterRequest } from "../interfaces/simulator.interface";

interface SimulatorContextType {
    showSimulation: boolean,
    setShowSimulation: (t : boolean) => void,
    scheduleSimulation: IGetSimulatorResponse,
    setScheduleSimulation: (t: IGetSimulatorResponse) => void,
    simulationRequest: ISimulatorFilterRequest,
    setSimulationRequest: (t: ISimulatorFilterRequest) => void
}

const SimulatorContext = createContext<SimulatorContextType | null>(
    null,
);

export const SimulatorProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [showSimulation, setShowSimulation] = useState<boolean>(false);
    const [scheduleSimulation, setScheduleSimulation] = useState<IGetSimulatorResponse>();
    const [simulationRequest, setSimulationRequest] = useState<ISimulatorFilterRequest>();

    return (
        <SimulatorContext.Provider
            value={{
                showSimulation,
                setShowSimulation,
                scheduleSimulation,
                setScheduleSimulation,
                simulationRequest,
                setSimulationRequest
            }}
        >
            {children}
        </SimulatorContext.Provider>
    )
}

export const useSimulatorContext = (): SimulatorContextType => {
    const context = useContext(SimulatorContext);
    if(!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}