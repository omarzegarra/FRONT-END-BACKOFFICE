import { RowSelectProvider } from "@global/providers/RowSelectProvider"
import { OperacionesFideicomisoContainer } from "modules/bookkeeping/modules/operaciones-fideicomiso/ui/OperacionesFideicomisoContainer"
import { Suspense } from "react"

const OperacionesFideicomisoPage = () => {
    return (
        <RowSelectProvider>
            <Suspense>
                <OperacionesFideicomisoContainer/>
            </Suspense>
        </RowSelectProvider>
    )
}
export default OperacionesFideicomisoPage;
