import { RowSelectProvider } from "@global/providers/RowSelectProvider"
import { TipoServicioFideicomisoContainer } from "modules/bookkeeping/modules/tipo-servicio/TipoServicioFideicomisoContainer"
import { Suspense } from "react"

const TipoServicioFideicomisoPage = () => {
    return (
        <RowSelectProvider>
            <Suspense>
                <TipoServicioFideicomisoContainer/>
            </Suspense>
        </RowSelectProvider>
    )
}
export default TipoServicioFideicomisoPage;