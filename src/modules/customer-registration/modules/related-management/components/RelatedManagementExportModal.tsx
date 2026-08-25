import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useRelatedManagementExportModal } from "../hooks/useRelatedManagementExportModa";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const RelatedManagementExportModal = ({ isOpen, onClose }: Props) => {
  const {
    control,
    fromDate,
    handleClose,
    handleSubmit,
    isPending,
    isValid,
    onSubmit,
  } = useRelatedManagementExportModal(onClose);

  return (
    <CustomModal onClose={handleClose} open={isOpen}>
      <h3 className="modal-title">Exportar</h3>
      <p className="text-blue-400 mt-2 font-normal text-base">
        Seleccione el rango de fechas a consultar:
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2"
      >
        <CustomDatePickerClearable
          control={control}
          width="100%"
          name="fromDate"
          label="Desde"
          clearable
        />

        <CustomDatePickerClearable
          control={control}
          width="100%"
          name="toDate"
          label="Hasta"
          minDate={fromDate}
          clearable
        />

        <div className="sm:col-span-2 grid-cols-1 grid sm:grid-cols-2 gap-4">
          <CustomButton
            onClick={handleClose}
            variant="outline"
            disabled={isPending}
            type="button"
          >
            Cancelar
          </CustomButton>
          <CustomButton type="submit" disabled={!isValid || isPending}>
            Exportar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
