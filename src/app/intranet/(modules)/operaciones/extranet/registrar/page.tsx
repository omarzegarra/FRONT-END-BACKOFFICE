import RegistrarContainer from "modules/bookkeeping/modules/extranet/registrar/RegistrarContainer";
import { Suspense } from "react";

const CuentasPage = () => {
    return (
        <Suspense>
            <RegistrarContainer/>
        </Suspense>
    );
}

export default CuentasPage;