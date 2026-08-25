import { WarningIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface ImportantFactsConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  content: string;
  question: string;
  labelPrimary?: string;
  labelSecundary?: string;
  isPending?: boolean;
}

export const ImportantFactsConfirmationModal = ({
  open,
  onClose,
  onConfirm,
  title,
  content,
  question,
  labelPrimary = "Confirmar",
  labelSecundary = "Cancelar",
  isPending = false,
}: ImportantFactsConfirmationModalProps) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      width="490px"
      className="!overflow-hidden !rounded-[16px] !bg-white !p-0"
      classNameButton="!top-5 !right-5"
    >
      <div className="flex h-[384px] w-full flex-col items-center gap-4 px-8 py-8 text-center">
        <div className="flex w-full flex-1 flex-col items-center gap-4">
          <WarningIcon sx={{ width: 72, height: 72 }} fill="#FF0000" />

          <h3 className="text-[22px] font-medium leading-7 tracking-[-0.6px] text-[#14205B]">
            {title}
          </h3>

          <p className="text-[18px] font-normal leading-7 tracking-[-0.06px] text-[#14205B]">
            {content}
          </p>

          <p className="text-[18px] font-normal leading-7 tracking-[-0.06px] text-[#14205B]">
            {question}
          </p>
        </div>

        <div className="flex w-full gap-6 pt-1">
          <CustomButton
            variant="outline"
            className="!h-[56px] !w-full !rounded-[10px] !px-7 !text-[20px] !font-medium"
            onClick={onClose}
          >
            {labelSecundary}
          </CustomButton>
          <CustomButton
            className="!h-[56px] !w-full !rounded-[10px] !px-7 !text-[20px] !font-medium"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? `${labelPrimary}...` : labelPrimary}
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
