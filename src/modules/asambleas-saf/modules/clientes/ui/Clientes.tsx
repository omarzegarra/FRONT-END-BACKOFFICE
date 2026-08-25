import { useClientesContext } from "../provider/ClientesProvider"
import { ClientesFilter } from "./ClientesFilter/ClientesFilter"
import { ClientesTable } from "./ClientesTable/ClientesTable"
import { ModalAddClienteFirmante } from "./ModalAddClienteFirmante/ModalAddClienteFirmante"
import { ModalEditClienteFirmante } from "./ModalEditClienteFirmante/ModalEditClienteFirmante"
import { ModalInfoClientePartipaciones } from "./ModalInfoClientePartipaciones/ModalInfoClientePartipaciones"
import { ModalRegisterMassive } from "./ModalRegisterMassive/ModalRegisterMassive"


export const Clientes = () => {
  const {modalAddClienteFirmante, modalEditClienteFirmante, modalInfoClienteParticipaciones, modalRegisterMassive} = useClientesContext();

  return (
    <>
      {
        modalAddClienteFirmante.open && (
          <ModalAddClienteFirmante />
        )
      }
      {
        modalEditClienteFirmante.open && (
          <ModalEditClienteFirmante />
        )
      }
     {
        modalInfoClienteParticipaciones.open && (
          <ModalInfoClientePartipaciones />
        )
      }

      {
        modalRegisterMassive.open && (
          <ModalRegisterMassive />
        )
      }
      
      <div className='flex flex-col gap-8'>
        <ClientesFilter />
        <ClientesTable />
      </div>

    </>
  )
}
