import AsambleaRegistrantesFilters from "./RegistrantesMain/AsambleaRegistrantesFilters";
import AsistenciaPreviewFilters from "./RegistrantesMain/AsambleaRegistrantesFilters";
import { AsambleaRegistrantesTable } from "./RegistrantesMain/AsambleaRegistrantesTable";


export const AsambleaRegistrantes = () => {

    return (

        <>
            <AsambleaRegistrantesFilters />
            <AsambleaRegistrantesTable />
        </>
    )

}