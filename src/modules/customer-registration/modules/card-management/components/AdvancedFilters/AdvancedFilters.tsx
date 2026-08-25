import { CustomModal } from "@ui/CustomModal/CustomModal";
import { HeaderModalUser } from "modules/users/components/ModalShowUser/HeaderModalUser";
import { useAdvancedFilters } from "./useAdvancedFilters";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { IModalPropsComponent } from "@global/interface/modals.interface";

export const AdvancedFilters = ({ open, onClose }: IModalPropsComponent) => {
  const { control, handleSubmit, onSubmit, onReset, bodyRequest, watch } =
    useAdvancedFilters(onClose);

  return (
    <CustomModal onClose={onClose} open={open}>
      <HeaderModalUser
        title="Filtro Avanzado"
        subtitle="Seleccione los campos para filtrar de manera específica"
      />
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-5">
          <CustomInput
            control={control}
            name="officer"
            label="Funcionario"
            placeholder="Digite nombre"
            width="100%"
          />
          <CustomInput
            control={control}
            name="cavaliCode"
            label="Código CAVALI"
            placeholder="Digite el número"
            width="100%"
            type="number"
          />
        </div>
        <div className="grid grid-cols-1 gap-y-5 mt-5 lg:grid-cols-2 lg:gap-x-5">
          <CustomButton type="button" variant="outline" onClick={onReset}>
            Borrar Filtros
          </CustomButton>
          <CustomButton
            type="submit"
            variant="primary"
            disabled={
              !bodyRequest.codEmpresa
            }
          >
            Filtrar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
