
import MovimientosContainer from "modules/bookkeeping/modules/tesoreria-st/movimientos/MovimientosContainer";
import { Suspense } from "react";

const MovimientoPage = () => {
    return (
        <Suspense>
            <MovimientosContainer/>
        </Suspense>
    );
}

export default MovimientoPage;