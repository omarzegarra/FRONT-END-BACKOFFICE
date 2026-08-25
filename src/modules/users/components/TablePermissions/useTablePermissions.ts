import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { IPermission } from "../UserManage/interfaces/permission-interface";
import { formatDeletwPermission } from "../UserManage/adapter/delete-permission.adapter";
import { deletePermission } from "modules/users/services/users.service";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useUserStore } from "../UserManage/provider/useUserStore";

export const useTablePermissions = () => {

  const setLoader = useLoaderStore((state) => state.setLoader);
  const user = useUserStore((state) => state.user);

  const { mutateAsync: onDeletePermissionData, isPending:isPendingPermissionData } = useMutation({
    mutationKey: ["delite-permission"],
    mutationFn: async (permission: IPermission) => {
      setLoader(true);
      const body = formatDeletwPermission(permission, user.code);
      return deletePermission(body);
    },
    onSuccess: () => {
      toast.success("Permiso eliminado correctamente", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        style: {
          zIndex: 9999,
        }
      });
      queryClient.invalidateQueries({queryKey: ["getPermissions"]})
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });


  return {
    onDeletePermissionData,
  }
}
