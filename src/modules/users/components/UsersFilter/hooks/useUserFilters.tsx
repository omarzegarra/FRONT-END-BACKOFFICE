import { yupResolver } from "@hookform/resolvers/yup";
import {
  userFilterSchema,
  UserFilterSchema,
} from "modules/users/schema/user-filter.schema";
import { useQueryParamasUsersStore } from "modules/users/store/useQueryParamsUsersStore";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useUserStore } from "../../UserManage/provider/useUserStore";
import { useModal } from "@global/hooks/useModal";

export const useUsersFilters = () => {
  const bodyRequest = useQueryParamasUsersStore((state) => state.bodyRequest);

  const addUserModal = useModal();

  const setUser = useUserStore((state) => state.setUser);

  const onHandleUserManage = () => {
    // setUserManage(true);
    addUserModal.openModal();
    setUser(null);
  };

  const { apellidos, correo, dni, nombre } = bodyRequest;

  const { control, handleSubmit, reset, watch } = useForm<UserFilterSchema>({
    defaultValues: {
      dni: dni !== null ? dni : "",
      lastName: apellidos !== null ? apellidos : "",
      name: nombre !== null ? nombre : "",
      email: correo !== null ? correo : "",
    },
    resolver: yupResolver(userFilterSchema),
  });

  const watchAllFields = watch();

  const handleReset = () => {
    reset({
      dni: "",
      lastName: "",
      name: "",
      email: "",
    });
  };

  useEffect(() => {
    reset({
      dni: dni !== null ? dni : "",
      lastName: apellidos !== null ? apellidos : "",
      name: nombre !== null ? nombre : "",
      email: correo !== null ? correo : "",
    });
  }, [bodyRequest]);

  return {
    control,
    handleSubmit,
    handleReset,
    watchAllFields,
    onHandleUserManage,
    addUserModal
  };
};
