import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { editUser, getCompanies, getUsers, verifyUser } from "modules/users/services/users.service";
import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { useForm } from "react-hook-form";
import {
  userManageSchema,
  UserManageSchema,
} from "../schema/user-manage.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useUserStore } from "../provider/useUserStore";
import { formatEditUserAdapter } from "../adapter/edit-user.adapter";
import { queryClient } from "@global/providers";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

interface UseUserForm {
  openNextModal: () => void;
}

export const useUserForm = ({ openNextModal }: UseUserForm) => {
  const user = useUserStore((state) => state.user);

  const setUser = useUserStore((state) => state.setUser);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    getValues,
    trigger
  } = useForm<UserManageSchema>({
    mode: "onChange",
    defaultValues: user
      ? {
          dniNumber: user.dni,
          paternalSurname: user.patternalSurname,
          maternalSurname: user.maternalSurname,
          name: user.name,
          phone: user.cellphone,
          email: user.email,
          userName: user.user,
          company: user.company != null ? String(user.company) : null,
        }
      : {
          dniNumber: "",
          paternalSurname: "",
          maternalSurname: "",
          name: "",
          phone: "",
          email: "",
          userName: "",
          company: null,
        },
    resolver: yupResolver(userManageSchema),
  });

  const { data: dataCompanies = [] } = useQuery({
    queryKey: ["get-companies-form"],
    queryFn: async () => {
      const response = await getCompanies();
      return formatSelectAdapter(response);
    },
  });

  const { mutateAsync: onEditUser, isPending: isPendingEditUser } = useMutation(
    {
      mutationKey: ["editUser"],
      mutationFn: async (data: UserManageSchema) => {
        setLoader(true);
        const body = formatEditUserAdapter(data, user);

        return editUser(user.code, body);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["get-users"] });
      },
      onError: (error) => {
        toast.error(error.message);
        return;
      },
      onSettled: () => {
        setLoader(false);
      }
    }
  );

  const { mutateAsync: onVlidateUser } = useMutation({
    mutationKey: ["valid-user", {getValues}],
    mutationFn: async () => {
      setLoader(true);
      const body = {
        correo: getValues("email"),
        usuario: getValues("userName"),
        documento: +getValues("dniNumber"),
      };

      return verifyUser(body);
    },
    onSuccess: () => {
      openNextModal();
      setUser({
        code: null,
        dni: getValues("dniNumber"),
        patternalSurname: getValues("paternalSurname"),
        maternalSurname: getValues("maternalSurname"),
        name: getValues("name"),
        cellphone: getValues("phone"),
        email: getValues("email"),
        user: getValues("userName"),
        status: true,
        company: getValues("company") ?? null,
      });
      reset();
    },
    onError: (error) => {
      toast.error(error.message);
      return;
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: UserManageSchema) => {
    user.code && (await onEditUser(data));
  };

  const handlePermission = async () => {
    const isValid = await trigger();
    if (!user?.code && isValid) {
      await onVlidateUser();
    }
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    user,
    isPendingEditUser,
    handlePermission,
    dataCompanies,
  };
};
