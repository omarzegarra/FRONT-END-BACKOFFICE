import { CheckBlueIcon, WarningIcon } from "@global/icons";

interface Props {
  closeModal: () => void;
  message: string;
  typeIcon?: "warning" | "check";
}

export const LastMessage = ({
  closeModal,
  message,
  typeIcon = "check",
}: Props) => {
  return (
    <>
    <div className="px-3">
<div className="flex flex-col items-center justify-center gap-y-5 mb-[21px] mt-[24px]">
        {typeIcon === "warning" ? (
          <WarningIcon className="text-[60px]"/>
        ) : (
          <CheckBlueIcon className="text-blue-200 text-[60px]" />
        )}
        <h3 className="modal-title">
          ¡Importante!
        </h3>
      </div>
      <p className="text-blue-400 font-normal text-lg text-left mb-[40px] whitespace-pre-line">
        {message}
      </p>
      <button
        className="btn-blue-dark w-full font-medium text-lg h-[44px]"
        onClick={closeModal}
      >
        Comprendido
      </button>
    </div>
      
    </>
  );
};
