"use client";

import { QuorumProvider } from "../provider/QuorumProvider"
import { QuorumHistory } from "../ui/QuorumHistory"

export const QuorumLayout = () => {

    return (
        <QuorumProvider>
            <QuorumHistory />
        </QuorumProvider>
    )
}