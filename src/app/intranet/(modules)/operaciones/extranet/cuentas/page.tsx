import CuentasContainer from "modules/bookkeeping/modules/extranet/cuentas/CuentasContainer";
import { Suspense } from "react";

const CuentasPage = () => {
    return (
        <Suspense>
            <CuentasContainer/>
        </Suspense>
    );
}

export default CuentasPage;