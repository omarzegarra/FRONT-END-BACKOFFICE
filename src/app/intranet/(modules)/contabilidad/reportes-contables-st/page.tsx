import { ReportesContablesSTContainer } from "modules/bookkeeping/modules/reportes-contables-st/ui/ReportesContablesSTContainer";
import { Suspense } from "react"

const ReportesContablesSTPage = () => {
    return (
        <Suspense>
            <ReportesContablesSTContainer/>
        </Suspense>
    );
};
export default ReportesContablesSTPage;