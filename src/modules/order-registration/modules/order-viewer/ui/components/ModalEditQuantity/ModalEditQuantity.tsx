import { IModalPropsComponent } from "@global/interface/modals.interface";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import React from "react";
import { useModalEditQuantity } from "./useModalEditQuantity";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { WarningIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

export const ModalEditQuantity = ({ onClose, open }: IModalPropsComponent) => {
  const { onSubmit, control, isValid, errors } = useModalEditQuantity();

  return (
    <CustomModal width="500px" onClose={onClose} open={open}>
      <div className="px-5 pt-3 pb-6 flex flex-col gap-2">
        <WarningIcon sx={{marginX: "auto", fontSize:"4rem"}} fill="#1164E7" />
        <h3 className="text-2xl font-bold text-[#14205B] text-center">
          ¿Seguro que deseas editar la cantidad?
        </h3>
        <form onSubmit={onSubmit} className="mt-3 flex flex-col gap-5">
          <CustomInput
            control={control}
            name="quantity"
            placeholder="Cantidad"
            label="Cantidad"
            type="number"
            width="100%"
            errorMessage={errors.quantity?.message}
            hasValidation
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CustomButton
              variant="outline"
              onClick={onClose}
              type="button"
              sizes="sm"
              className="h-14"
            >
              Cancelar
            </CustomButton>
            <CustomButton
              variant="primary"
              type="submit"
              sizes="sm"
              disabled={!isValid}
              className="h-14"
            >
              Confirmar
            </CustomButton>
          </div>
        </form>
      </div>
    </CustomModal>
  );
};
