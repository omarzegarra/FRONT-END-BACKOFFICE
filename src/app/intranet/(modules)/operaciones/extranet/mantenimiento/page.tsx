import MantenimientoContainer from "modules/bookkeeping/modules/extranet/mantenimiento/MantenimientoContainer";
import { Suspense } from "react";

const CuentasPage = () => {
    return (
        <Suspense>
            <MantenimientoContainer/>
        </Suspense>
    );
}

export default CuentasPage;