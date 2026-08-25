import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomAutocomplete } from "@ui/Atoms/CustomAutocomplete/CustomAutocomplete";
import { useUserForm } from "./useUserForm";
import { HeaderModalUser } from "../../ModalShowUser/HeaderModalUser";

interface Props {
  openConfigurePermits: () => void;
}

export const UserForm = ({ openConfigurePermits }: Props) => {
  const {
    control,
    handleSubmit,
    onSubmit,
    errors,
    user,
    isPendingEditUser,
    handlePermission,
    dataCompanies,
  } = useUserForm({ openNextModal: openConfigurePermits });

  const openModalPermissions = () => {
    if (user?.code) {
      openConfigurePermits();
    }
    handlePermission();
  };

  return (
    <>
      <HeaderModalUser
        title={user?.code ? "Editar Perfil Usuario" : "Agregar Nuevo Usuario"}
        subtitle="Complete los campos"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-[30px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-11">
          <CustomInput
            width="100%"
            name="dniNumber"
            control={control}
            label="Número DNI"
            placeholder="Número DNI"
            errorMessage={errors.dniNumber?.message}
            hasValidation
            type="number"
          />
          <CustomInput
            width="100%"
            name="paternalSurname"
            control={control}
            label="Apellido Paterno"
            placeholder="Apellido Paterno"
            errorMessage={errors.paternalSurname?.message}
            hasValidation
            isUpperCase
          />
          <CustomInput
            width="100%"
            name="maternalSurname"
            control={control}
            label="Apellido Materno"
            placeholder="Apellido Materno"
            errorMessage={errors.maternalSurname?.message}
            hasValidation
            isUpperCase
          />
          <CustomInput
            width="100%"
            name="name"
            control={control}
            label="Nombres"
            placeholder="Nombres"
            errorMessage={errors.name?.message}
            hasValidation
            isUpperCase
          />
          <CustomInput
            width="100%"
            name="phone"
            control={control}
            label="Teléfono"
            placeholder="Teléfono"
            errorMessage={errors.phone?.message}
            hasValidation
            type="number"
          />
          <CustomInput
            width="100%"
            name="email"
            control={control}
            label="Correo"
            placeholder="Correo"
            errorMessage={errors.email?.message}
            hasValidation
          />
          <CustomInput
            width="100%"
            name="userName"
            control={control}
            label="Usuario"
            placeholder="Usuario"
            errorMessage={errors.userName?.message}
            hasValidation
            isUpperCase
          />
          <CustomAutocomplete
            width="100%"
            height="50px"
            name="company"
            control={control}
            label="Empresa"
            options={dataCompanies}
          />
        </div>
        <div
          className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] ${
            user?.code ? "sm:grid-cols-2" : ""
          }`}
        >
          <CustomButton
            type="button"
            variant="outline"
            onClick={openModalPermissions}
            disabled={isPendingEditUser}
          >
            Configurar Permisos
          </CustomButton>
          {user?.code && (
            <CustomButton
              type="submit"
              disabled={isPendingEditUser || !user?.code}
            >
              Guardar
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
};
