import { SETUP_TAB } from "../const";
import { useArchivosIntContext } from "../provider/ArchivosIntermediacionProvider";
import { ArchivosIntermediacionHeader } from "./components/ArchivosIntermediacionHeader/ArchivosIntermediacionHeader"
import { CargaInicialTable } from "./components/CargaInicialTable/CargaInicialTable";
import { ErroresCargaTable } from "./components/ErroresCargaTable/ErroresCargaTable";

export const ArchivosIntermediacion = () => {
  const { setupTabValue } = useArchivosIntContext();

  return (
    <>
      <ArchivosIntermediacionHeader />

      <div hidden={setupTabValue !== SETUP_TAB.CARGA_INICIAL.ID}>
        <CargaInicialTable />
      </div>

      <div hidden={setupTabValue !== SETUP_TAB.ERRORES.ID}>
        <ErroresCargaTable />
      </div>
    </>
  )
}
