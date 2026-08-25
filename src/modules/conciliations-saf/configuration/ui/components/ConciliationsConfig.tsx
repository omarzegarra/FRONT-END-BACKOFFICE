import { useConcilConfigContext } from "../../provider/ConcilConfigProvider";
import ConciliationForm from "./ConciliationForm/ConciliationForm";
import { ModalRulesInformationConcil } from "./ModalRulesInformactionConcil/ModalRulesInformationConcil";

export const ConciliationsConfig = () => {
  const { modalRulesInfo } = useConcilConfigContext();

  return (
    <>
      {modalRulesInfo.open && (
        <ModalRulesInformationConcil
          isOpen={modalRulesInfo.open}
          onClose={modalRulesInfo.closeModal}
        />
      )}

      <ConciliationForm />
    </>
  );
}