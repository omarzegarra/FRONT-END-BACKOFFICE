import { CustomModal } from "@ui/CustomModal/CustomModal";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";
import { AddPuntoAgendaForm } from "../AddPuntoAgendaForm/AddPuntoAgendaForm";

export const ModalAddPuntoAgenda = () => {

  const { modalAddPuntoAgenda: {open, closeModal} } = usePuntosAgendaContext();

  return (
    <CustomModal
      onClose={closeModal}
      open={open}
    >
        <div className='flex flex-col gap-4 text-blue-400 mt-8'>
          <h3 className='font-bold text-xl lg:text-[32px] text-center'>
            Agregar Punto de Agenda
          </h3>
          <AddPuntoAgendaForm />
        </div>
    </CustomModal>
  )
}
