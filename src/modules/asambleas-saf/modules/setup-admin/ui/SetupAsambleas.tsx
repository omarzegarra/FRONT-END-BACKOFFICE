import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";
import { ModalAsambleaForm } from "./ModalCargaIndividual/ModalAsambleaForm";
import { ModalAsambleaMasivo } from "./ModalCargaMasiva/ModalAsambleaMasivo";
import { ModalFinalAsambleaForm } from "./ModalFinalizarAsamblea/ModalFinalizarAsamblea";
import SetupFiltersAsamblea from "./SetupMainView/SetupFiltersAsamblea";
import { SetupTableAsamblea } from "./SetupMainView/SetupTableAsamblea";

export const SetupAsambleas = () => {

  const { modalAsambleaMasivo, modalAsambleaForm, modalFinalAsambleaForm } = useSetupAsambleaContext();

  return (
    <>
      {
        modalAsambleaMasivo.open && (
          <ModalAsambleaMasivo
            isOpen={modalAsambleaMasivo.open}
            onClose={modalAsambleaMasivo.closeModal}
          />
        )
      }

      {
        modalAsambleaForm.open && (
          <ModalAsambleaForm
            isOpen={modalAsambleaForm.open}
            onClose={modalAsambleaForm.closeModal}
          />
        )
      }

      {
        modalFinalAsambleaForm.open && (
          <ModalFinalAsambleaForm
            isOpen={modalFinalAsambleaForm.open}
            onClose={modalFinalAsambleaForm.closeModal}
          />
        )
      }

      <SetupFiltersAsamblea />
      <SetupTableAsamblea />
    </>
  );
}