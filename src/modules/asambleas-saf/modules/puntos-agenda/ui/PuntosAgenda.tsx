import { usePuntosAgendaContext } from "../provider/PuntosAgendaProvider"
import { ModalAddPuntoAgenda } from "./AddPuntoAgendaModal/ModalAddPuntoAgenda";
import { ModalDeletePuntoAgenda } from "./ModalDeletePuntoAgenda/ModalDeletePuntoAgenda";
import { ModalEditPuntoAgenda } from "./ModalEditPuntoAgenda/ModalEditPuntoAgenda";
import { PuntosAgendaFilter } from "./PuntosAgendaHeader/PuntosAgendaFilter"
import { PuntosAgendaTable } from "./PuntosAgendaTable/PuntosAgendaTable"

export const PuntosAgenda = () => {
  const { modalAddPuntoAgenda, modalEditPuntoAgenda, modalDeletePuntoAgenda } = usePuntosAgendaContext();
  return (
    <>
      {
        modalAddPuntoAgenda.open && (
          <ModalAddPuntoAgenda />
        )
      }
      {
        modalEditPuntoAgenda.open && (
          <ModalEditPuntoAgenda />
        )
      }
      {
        modalDeletePuntoAgenda.open && (
          <ModalDeletePuntoAgenda />
        )
      }
      <div className='flex flex-col gap-8'>
        <PuntosAgendaFilter />
        <PuntosAgendaTable />
      </div>

    </>
  )
}

