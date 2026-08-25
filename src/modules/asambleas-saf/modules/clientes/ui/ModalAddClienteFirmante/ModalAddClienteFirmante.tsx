import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useClientesContext } from "../../provider/ClientesProvider";
import { AddFirmanteForm } from "../AddFirmanteForm/AddFirmanteForm";

export const ModalAddClienteFirmante = () => {

  const { modalAddClienteFirmante: {open, closeModal} } = useClientesContext();

  return (
    <CustomModal
      onClose={closeModal}
      open={open}
      width="800px"
    >
        <div className='flex flex-col gap-4 text-blue-400 mt-8'>
          <h3 className='font-bold text-xl lg:text-[32px] text-center'>
            Registrar Representante
          </h3>
          <AddFirmanteForm />
        </div>
    </CustomModal>
  )
}
