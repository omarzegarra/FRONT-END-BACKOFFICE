import { CustomModal } from "@ui/CustomModal/CustomModal";
import { DetailRow } from "./DetailRow";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useModalDetailTransaction } from "../../hook/useModalDetailTransaction";
import { TableDetailDebeHaber } from "./TableDetailDebeHaber";

interface ModalDetailTransactionProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ModalDetailTransaction = ({
  isOpen,
  onClose,
}: ModalDetailTransactionProps) => {
  const { handleOpenModalTransaction, detailTransaction, isFetching } = useModalDetailTransaction();

  return (
    <CustomModal
      className="!p-8 lg:max-h-none"
      width="790px"
      onClose={onClose}
      open={isOpen}
    >
      <h3 className="fmodal-title">Detalle</h3>
      <div className="p-4 bg-[#FAFBFF] space-y-6 mt-6">
        <DetailRow
          isFetching={isFetching}
          label="¿Alta o baja?"
          value={detailTransaction?.highOrLow ?? "--"}
        />
        <DetailRow
          isFetching={isFetching}
          label="Código del bien"
          value={detailTransaction?.codeProperty?.split("-")[0] ?? "--"}
        />
        <DetailRow
          isFetching={isFetching}
          label="Nombre del bien"
          value={detailTransaction?.codeProperty?.split("-")[1] ?? "--"}
        />
        <DetailRow
          isFetching={isFetching}
          label="¿Bien o servicio?"
          value={detailTransaction?.propertyType ?? "--"}
        />
        <DetailRow
          isFetching={isFetching}
          label="Cuenta contable"
          value={detailTransaction?.accountingAccount ?? "--"}
        />
        <DetailRow
          isFetching={isFetching}
          label="Tipo de moneda"
          value={detailTransaction?.currency ?? "--"}
        />
      </div>
      <div className="flex flex-col lg:flex-row mt-2">
        <TableDetailDebeHaber
          detailTransaction={detailTransaction?.obligation || []}
          name="Debe"
          isFetching={isFetching}
        />
        <TableDetailDebeHaber
          detailTransaction={detailTransaction?.credit || []}
          name="Haber"
          isFetching={isFetching}
        />
      </div>
      <div className="mt-4 flex flex-col lg:flex-row gap-4">
        <CustomButton
          onClick={onClose}
          type="button"
          variant="outline"
          className="flex-1"
        >
          Cancelar
        </CustomButton>
        <CustomButton
          type="button"
          variant="primary"
          className="flex-1"
          onClick={handleOpenModalTransaction}
        >
          Editar
        </CustomButton>
      </div>
    </CustomModal>
  );
};
