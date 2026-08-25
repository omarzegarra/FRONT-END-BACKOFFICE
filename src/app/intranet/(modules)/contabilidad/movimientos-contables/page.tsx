import { MovimientosContablesContainer } from "modules/bookkeeping/modules/movimientos-contables/MovimientosContablesContainer";
import { Suspense } from "react"

const MovimientosContablesPage = () => {
    return (
        <Suspense>
            <MovimientosContablesContainer/>
        </Suspense>
    );
};
export default MovimientosContablesPage;