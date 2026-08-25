import { CustomModal } from "@ui/CustomModal/CustomModal";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";
import { EditPuntoAgendaForm } from "../EditPuntoAgendaForm/EditPuntoAgendaForm";
import { useGetPuntoAgendaData } from "../../hooks/useGetPuntoAgendaData";
import { Skeleton } from "@mui/material";


export const ModalEditPuntoAgenda = () => {

  const { modalEditPuntoAgenda: { open, closeModal }, selectedPuntoAgendaId } = usePuntosAgendaContext();
  const { puntoAgenda, isFetchingPuntoAgenda } = useGetPuntoAgendaData(selectedPuntoAgendaId);

  return (
    <CustomModal
      onClose={closeModal}
      open={open}
    >
      {
        isFetchingPuntoAgenda ? (
          <Skeleton
            variant='rectangular'
            height={450}
          />
        ) : (
          <div className='flex flex-col gap-4 text-blue-400 mt-8'>
            <h3 className='font-bold text-xl lg:text-[32px] text-center'>
              Editar Punto de Agenda
            </h3>
            <EditPuntoAgendaForm puntoAgenda={puntoAgenda} />
          </div>
        )
      }

    </CustomModal>
  )
}
