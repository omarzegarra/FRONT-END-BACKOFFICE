import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalEdit } from "./useModalEdit";
import { MessageEditIcon } from "@global/icons";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { IModalPropsComponent } from "@global/interface/modals.interface";

export const ModalEdit = ({ open, onClose }: IModalPropsComponent) => {
  const { control, handleSubmit, onSubmit, errors, isPending, isValid } = useModalEdit();

  return (
    <CustomModal onClose={onClose} open={open}>
      <div className="flex items-center justify-center gap-x-5 pt-11">
        <MessageEditIcon sx={{ color: "#292D32", fontSize: "24px" }} />
        <h3 className="font-medium text-xl text-blue-400">Código CAVALI</h3>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-[300px] mx-auto mt-5 lg:w-[360px]">
          <CustomInput
            control={control}
            name="cavaliNumber"
            label="Digita Nuevo Código"
            placeholder="Digite el número"
            width="100%"
            errorMessage={errors.cavaliNumber?.message}
            hasValidation
            type="number"
          />
        </div>
        <div className="grid grid-cols-1 gap-y-5 mt-5 lg:grid-cols-2 lg:gap-x-5">
          <CustomButton
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Regresar
          </CustomButton>
          <CustomButton
            type="submit"
            variant="primary"
            disabled={isPending || !isValid}
          >
            Guardar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
