import { WarningIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title: string;
  description?: string;
}

export const CustomDeleteModal = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
}: Props) => {
  if (!open) return null;
  return (
    <CustomModal open={open} onClose={onClose} width="500px">
      <div className="space-y-4">
        <div className="flex mx-auto px-2 flex-col items-center justify-center gap-2">
          <div className="text-5xl">
            <WarningIcon fill="#FF0000" fontSize="inherit" />
          </div>
          <h2 className="text-lg md:text-xl text-blue-400 font-medium">{title}</h2>
          <p className="text-blue-400 text-center font-light text-sm md:text-base">{description}</p>
        </div>
        <div className="grid-cols-1 grid sm:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" type="button" onClick={onClose}>
            Cancelar
          </CustomButton>
          <CustomButton onClick={onConfirm} type="button">
            Eliminar
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
