import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useClientesContext } from "../../provider/ClientesProvider";
import { EditFirmanteForm } from "../EditFirmanteForm/EditFirmanteForm";
import { useGetSignatoryData } from "../../hooks/useGetSignatoryData";
import { Skeleton } from "@mui/material";

export const ModalEditClienteFirmante = () => {

  const { modalEditClienteFirmante: { open, closeModal }, selectedClienteFirmanteId } = useClientesContext();
  const { signatoryData, isFetchingSignatoryData } = useGetSignatoryData(selectedClienteFirmanteId);

  return (
    <CustomModal
      onClose={closeModal}
      open={open}
      width="800px"
    >
      {
        isFetchingSignatoryData ? (
          <Skeleton
            variant='rectangular'
            height={350}
            width={"full"}
          />
        ) :
          (
            <div className='flex flex-col gap-4 text-blue-400 mt-8'>
              <h3 className='font-bold text-xl lg:text-[32px] text-center'>
                Editar Representante
              </h3>
              <EditFirmanteForm data={signatoryData} />
            </div>
          )
      }
    </CustomModal>
  )
}
