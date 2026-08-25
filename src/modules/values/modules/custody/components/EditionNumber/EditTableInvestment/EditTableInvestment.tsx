import { MessageEditIcon } from "@global/icons";
import { useEditTableInvestment } from "./useEditTableInvestment";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import {
  IValuesCustodyLetter,
  SelectedCodes,
} from "modules/values/interfaces/response/custody-letter.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useWriteText } from "modules/values/hooks/useWriteText";

interface Props {
  nextStep: () => void;
  closeModal: () => void;
  currentValue: IValuesCustodyLetter;
  codes: SelectedCodes;
  isEditable?: boolean;
}

export const EditTableInvestment = ({
  nextStep,
  closeModal,
  currentValue,
  codes,
  isEditable = true,
}: Props) => {
  const { control, handleSubmit, onSubmit, errors, isDisabled } =
    useEditTableInvestment({
      currentValue,
      codes,
      nextStep,
    });

	const { onWriteText } = useWriteText()

  return (
    <>
      <div className="flex items-center justify-center gap-x-5 mb-[21px] mt-[24px]">
        <MessageEditIcon sx={{ color: "#292D32", fontSize: "24px" }} />
        <h3 className="modal-title">
          Inversión
        </h3>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-[72px]">
          <CustomInput
            control={control}
            label="Nemotécnico"
            name="mnemonic"
            disabled
            width="100%"
            errorMessage={errors.mnemonic?.message}
          />
          <CustomInput
            control={control}
            label="Digita Nuevo ISIN"
            name="newIsin"
            placeholder="Digite el número"
            width="100%"
            errorMessage={errors.newIsin?.message}
            hasValidation
						disabled={isEditable ? false : true}
          />
        </div>
        <div className="grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2">
          <CustomButton variant="outline" onClick={closeModal}>
            Cancelar
          </CustomButton>
          {isEditable ? (
            <CustomButton type="submit" disabled={isDisabled}>
              Guardar
            </CustomButton>
          ) : (
            <CustomButton
							type="button"
							onClick={() => onWriteText(currentValue.isinValue)}
						>
              Copiar
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
};
