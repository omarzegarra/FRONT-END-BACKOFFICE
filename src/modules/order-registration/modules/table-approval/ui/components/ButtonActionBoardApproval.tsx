import { cn } from "@global/utils/mergeClasses";

interface IButtonActionBoardApprovalProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  typeButtonAction: "approve" | "reject";
  disabled?: boolean;
}

export const ButtonActionBoardApproval = ({
  typeButtonAction,
  disabled,
  ...props
}: IButtonActionBoardApprovalProps) => {
  return (
    <button
      {...props}
      disabled={disabled}
      type="button"
      className={cn(
        "rounded-md border bg-white py-2 px-4 flex items-center justify-center gap-2 transition-all duration-300",
        {
          "border-green-700 text-green-700 hover:bg-green-700 hover:text-white": typeButtonAction === "approve",
          "border-red-700 text-red-700 hover:bg-red-700 hover:text-white": typeButtonAction === "reject",
          "bg-blue-400 text-white border-none opacity-50 hover:bg-blue-400 cursor-not-allowed": disabled,
        }
      )}
    >
      {typeButtonAction === "approve" ? (
        <>
          &#x2713; <span>Aprobar</span>
        </>
      ) : (
        <>
          &times;<span>Rechazar</span>
        </>
      )}
    </button>
  );
};
