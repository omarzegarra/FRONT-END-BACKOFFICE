"use client";

import { Box } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { useUsersFilters } from "./hooks/useUserFilters";
import { SearchIcon } from "@global/icons";
import { UserFilterSchema } from "modules/users/schema/user-filter.schema";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { UserManage } from "../UserManage/UserManage";

export interface UsersFilterProps {
  handleFilters: (filters: UserFilterSchema) => void;
}

export const UsersFilter = ({ handleFilters }: UsersFilterProps) => {
  const {
    control,
    handleSubmit,
    handleReset,
    watchAllFields,
    onHandleUserManage,
    addUserModal,
  } = useUsersFilters();

  const onSubmit = (data: UserFilterSchema) => {
    handleFilters(data);
  };

  return (
    <>
      {addUserModal.open && (
        <UserManage open={addUserModal.open} onClose={addUserModal.closeModal} />
      )}
      <Box
        sx={{
          background: "white",
          padding: "25.5px 26px",
          borderBottomLeftRadius: "10px",
          borderBottomRightRadius: "10px",
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 gap-y-5 lg:grid-cols-4 lg:gap-x-5">
            <CustomInput
              control={control}
              label="DNI"
              name="dni"
              width="100%"
              placeholder="Digite DNI"
              type="number"
            />
            <CustomInput
              control={control}
              label="Apellidos"
              name="lastName"
              width="100%"
              placeholder="Ingreso apellido"
            />
            <CustomInput
              control={control}
              label="Nombres"
              name="name"
              width="100%"
              placeholder="Ingrese nombres"
            />
            <CustomInput
              control={control}
              label="Correo"
              name="email"
              width="100%"
              placeholder="Ingrese Correo"
              type="email"
            />
          </div>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              paddingTop: "20px",
              justifyContent: "flex-end",
            }}
          >
            <CustomButton
              type="button"
              sizes="sm"
              variant="outline"
              onClick={handleReset}
              disabled={Object.keys(watchAllFields).every(
                (key) => !watchAllFields[key]
              )}
            >
              Limpiar
            </CustomButton>
            <CustomButton variant="primary-icon" sizes="sm" type="submit">
              <SearchIcon sx={{ fontSize: "16px" }} />
              Buscar
            </CustomButton>
            <CustomButton
              type="button"
              variant="green"
              sizes="sm"
              onClick={onHandleUserManage}
            >
              Agregar Usuario
            </CustomButton>
          </Box>
        </form>
      </Box>
    </>
  );
};
