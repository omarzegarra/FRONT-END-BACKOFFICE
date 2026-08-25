import { RowSelectProvider } from "@global/providers/RowSelectProvider"
import { MantenimientoFideicomisoContainer } from "modules/bookkeeping/modules/mantenimiento-fideicomiso/ui/MantenimientoFideicomisoContainer";
import { Suspense } from "react"

const MantenimientoFideicomisoPage = () => {
    return (
        <RowSelectProvider>
            <Suspense>
                <MantenimientoFideicomisoContainer/>
            </Suspense>
        </RowSelectProvider>
    )
}

export default MantenimientoFideicomisoPage;