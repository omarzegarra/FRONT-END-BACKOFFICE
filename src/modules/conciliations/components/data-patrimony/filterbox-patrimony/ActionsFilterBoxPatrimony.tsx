import { MaximizeIcon, SearchIcon } from "@global/icons";
import React from "react";
import { ButtonFilterBoxPatrimony } from "./ButtonFilterBoxPatrimony";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface IActionsFilterBoxPatrimony {
  transferConciliation: () => void;
  onResetForm: () => void;
  disabledButtons?: boolean;
}

export const ActionsFilterBoxPatrimony = ({
  transferConciliation,
  onResetForm,
  disabledButtons,
}: IActionsFilterBoxPatrimony) => {
  const { selectRow } = useRowSelect();

  return (
    <div className="col-span-2 flex items-center flex-col sm:flex-row xl:justify-end gap-4">
      <CustomButton
        type="button"
        variant="outline"
				sizes="sm"
        onClick={onResetForm}
        disabled={disabledButtons}
				className="!h-full"
      >
        Limpiar
      </CustomButton>
      <ButtonFilterBoxPatrimony
        icon={<SearchIcon className="text-white text-[17px]" />}
        label="Buscar"
        type="submit"
        disabled={disabledButtons}
        className="w-full lg:w-[150px] h-12 btn-blue"
      />

      <ButtonFilterBoxPatrimony
        icon={<MaximizeIcon className="text-white text-[17px]" />}
        label="Tranferir Masivo"
        type="button"
        onClick={transferConciliation}
        disabled={selectRow.length === 0 || selectRow.length === 1}
        className="w-full lg:w-[150px] h-12 btn-blue !bg-[#D69F1A] disabled:!bg-[#BEC8D0]"
      />

      <ButtonFilterBoxPatrimony
        icon={<MaximizeIcon className="text-white text-[17px]" />}
        label="Tranferir la cuenta"
        type="button"
        onClick={transferConciliation}
        disabled={selectRow.length === 0 || selectRow.length > 1}
        className="w-full lg:w-[150px] h-12 btn-blue !bg-[#28C70C] disabled:!bg-[#BEC8D0]"
      />
    </div>
  );
};
