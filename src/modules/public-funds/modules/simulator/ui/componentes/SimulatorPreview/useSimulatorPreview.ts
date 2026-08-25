import { useState } from "react";

export const useSimulatorPreview = () => {

    const [simulationView, setSimulationView ] = useState("1");

    return {
        simulationView,
        setSimulationView
    };
}