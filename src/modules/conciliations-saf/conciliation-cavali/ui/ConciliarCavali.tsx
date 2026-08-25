import { SETUP_TAB } from "../const"
import { useConciliarCavaliContext } from "../provider/ConciliarCavaliProvider";
import { ConciliarCavaliHeader } from "./components/ConciliarCavaliHeader/ConciliarCavaliHeader"
import { ListaDetalladaTable } from "./components/ListaDetalladaTable/ListaDetalladaTable";
import { ListaResumidaTable } from "./components/ListaResumidaTable/ListaResumidaTable";

export const ConciliarCavali = () => {
  const { setupTabValue } = useConciliarCavaliContext();

  return (
    <>
      <ConciliarCavaliHeader />

      <div hidden={setupTabValue !== SETUP_TAB.DETALLADO.ID}>
        <ListaDetalladaTable />
      </div>

      <div hidden={setupTabValue !== SETUP_TAB.RESUMIDO.ID}>
        <ListaResumidaTable />
      </div>
    </>
  )
}
