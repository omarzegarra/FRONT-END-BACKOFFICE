import { useModal } from "@global/hooks/useModal";
import { cn } from "@global/utils/mergeClasses";
import { SaveModal } from "./SaveModal";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onSubmit?: () => void;
  onSave?: () => void;
  disabled?: boolean;
  labelButton?: string;
  containerClassName?: string;
}

export const ButtonActions = ({
  onSave,
  onSubmit,
  disabled,
  containerClassName,
  labelButton = 'Continuar',
  ...props
}: Props) => {

	const modalSave = useModal();

	const onSaveModal = () => {
		modalSave.openModal();
	}

  return (
    <>
		{
			modalSave.open && (
				<SaveModal
					onClose={modalSave.closeModal}
					open={modalSave.open}
				/>
			)
		}
      <div
        className={cn(
          "flex items-center justify-center flex-col gap-4 w-full",
          containerClassName
        )}
      >
        <button
          onClick={onSubmit}
          className="w-full sm:w-[250px] btn-blue-dark h-14 
				disabled:bg-[#D2E3F6]"
          disabled={disabled}
          type={props.type || "submit"}
          {...props}
        >
          {labelButton}
        </button>
        {/* <button type="button" onClick={onSaveModal} className="underline text-blue-500">
          Guardar y salir
        </button> */}
      </div>
    </>
  );
};
