import { WarningIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface ModalDeleteTransactionProps {
  isOpen: boolean;
  onClose: () => void;
  handleDeleteTransaction: () => Promise<void>;
}

export const ModalDeleteTransaction = ({
  isOpen,
  onClose,
  handleDeleteTransaction,
}: ModalDeleteTransactionProps) => {
  return (
    <CustomModal onClose={onClose} open={isOpen}>
      <WarningIcon
        sx={{
          color: "red.500",
          width: "64px",
          height: "64px",
          marginX: "auto",
          display: "block",
          marginTop: "24px",
        }}
      />
      <h4 className="text-blue-400 font-bold text-center text-2xl mx-auto w-2/3 my-5 sm:w-3/5">
        ¿Estás seguro de eliminar este registro?
      </h4>
      <p className="text-blue-400 text-center font-normal text-base">
        Estás a punto de eliminar este registro. ¿Deseas continuar?
      </p>
      <div className="mt-6 flex flex-col lg:flex-row gap-4">
        <CustomButton
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onClose}
        >
          Cancelar
        </CustomButton>
        <CustomButton
          type="button"
          variant="primary"
          className="flex-1"
          onClick={handleDeleteTransaction}
        >
          Eliminar
        </CustomButton>
      </div>
    </CustomModal>
  );
};
