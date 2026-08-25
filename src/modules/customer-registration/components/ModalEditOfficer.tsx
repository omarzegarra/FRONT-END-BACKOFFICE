import { MessageEditIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalOfficer } from "../hooks/useModalOfficer";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { IModalPropsComponent } from "@global/interface/modals.interface";


export const ModalEditOfficer = ({ open, onClose }: IModalPropsComponent) => {
  const { control, handleSubmit, isValid } = useModalOfficer();

  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="flex items-center justify-center gap-x-5 pt-11">
        <MessageEditIcon sx={{ color: "#292D32", fontSize: "24px" }} />
        <h3 className="modal-title">Editar funcionario</h3>
      </div>
      <form onSubmit={handleSubmit} className="mt-4">
        <CustomSelectForms
          control={control}
          name="officer"
          options={[
            { label: "Funcionario 1", value: "officer1" },
            { label: "Funcionario 2", value: "officer2" },
            { label: "Funcionario 3", value: "officer3" },
          ]}
          width="100%"
        />
        <div className="grid grid-cols-1 gap-y-5 mt-5 lg:grid-cols-2 lg:gap-x-5">
          <CustomButton type="button" variant="outline" onClick={onClose}>
            Regresar
          </CustomButton>
          <CustomButton type="submit" variant="primary" disabled={!isValid}>
            Guardar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
