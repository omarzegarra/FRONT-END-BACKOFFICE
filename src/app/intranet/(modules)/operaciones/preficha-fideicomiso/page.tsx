import { RowSelectProvider } from "@global/providers/RowSelectProvider"
import { PrefichaFideicomisoContainer } from "modules/bookkeeping/modules/preficha/ui/PrefichaFideicomisoContainer";
import { Suspense } from "react"

const PrefichaFideicomisoPage = () => {
    return (
        <RowSelectProvider>
            <Suspense>
                <PrefichaFideicomisoContainer/>
            </Suspense>
        </RowSelectProvider>
    )
}
export default PrefichaFideicomisoPage;