import { DinamicaContableContainer } from "modules/bookkeeping/modules/dinamica-contable/DinamicaContableContainer"
import { Suspense } from "react"

const DinamicaContablePage = () => {
    return (
        <Suspense>
            <DinamicaContableContainer/>
        </Suspense>
    );
};
export default DinamicaContablePage;