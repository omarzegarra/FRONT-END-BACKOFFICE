import { WarningIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "../CustomButton/CustomButton";

interface PropsRich {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  content: React.ReactNode;
  question?: React.ReactNode;
  labelPrimary?: string;
  labelSecundary?: string;
}

export const CustomModalConfirmationRich = ({
  open,
  onClose,
  onConfirm,
  title,
  content,
  question,
  labelPrimary = "Confirmar",
  labelSecundary = "Cancelar",
}: PropsRich) => {
  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="flex items-center flex-col gap-4 justify-center mt-[24px] text-blue-400 px-4 w-full">
        <div className="flex flex-col items-center text-center gap-4">
          <WarningIcon className="size-20 text-blue-200" />
          <h3 className="text-2xl sm:text-3xl font-bold">{title}</h3>
          <p className="text-sm sm:text-base">{content}</p>
          {question && <p className="text-sm sm:text-base">{question}</p>}
        </div>
        <div className="grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full">
          <CustomButton variant="outline" onClick={onClose}>{labelSecundary}</CustomButton>
          <CustomButton onClick={onConfirm}>{labelPrimary}</CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};