import TesoreriaContainer from "modules/bookkeeping/modules/extranet/tesoreria/TesoreriaContainer";
import { Suspense } from "react";

const CuentasPage = () => {
    return (
        <Suspense>
            <TesoreriaContainer/>
        </Suspense>
    );
}

export default CuentasPage;