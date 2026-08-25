import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  addUser,
  deletePermission,
  getCompanies,
  getListPermissionsAll,
  getMenu,
  getModules,
  getOption,
  registerPermission,
} from "modules/users/services/users.service";
import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import {
  registerPermissionSchema,
  RegisterPermissionSchema,
} from "../schema/register-permission.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { formatRegisterPermission } from "../adapter/register-permission.adapter";
import { useEffect, useState } from "react";
import { useUserStore } from "../provider/useUserStore";
import { IPermission } from "../interfaces/permission-interface";
import { formatListPermissionsAdapter } from "../../ModalShowUser/adarpet/format-list-permissions.adapter";
import { UserManageSchema } from "../schema/user-manage.schema";
import { formatAddUserAdapter } from "../adapter/add-user.adapter";
import { queryClient } from "@global/providers";
import { formatUserList } from "modules/users/adapter/user-list.adapter";
import { formatDeletwPermission } from "../adapter/delete-permission.adapter";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";


export const useConfigurePermits = (closePermissions: () => void) => {
  const [listPermission, setListPermission] = useState<IPermission[]>([]);

  const { control, handleSubmit, watch, reset, setValue, formState:{isValid} } =
    useForm<RegisterPermissionSchema>({
      defaultValues: {
        module: "",
        menu: "",
        option: "",
        company: [],
      },
      resolver: yupResolver(registerPermissionSchema),
    });

  const user = useUserStore((state) => state.user);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const setUser = useUserStore((state) => state.setUser);

  const moduleWatch = watch("module") ?? "";

  const menu = watch("menu") ?? "";

  const { data: dataModules, isFetching: isFetchinModules } = useQuery({
    queryKey: ["get-modules"],
    queryFn: async () => {
      const response = await getModules();

      const modules = formatSelectAdapter(response);

      return modules;
    },
  });

  const { data: dataMenu = [], isFetching: isFetchingMenu } = useQuery({
    queryKey: ["get-menu", { moduleWatch }],
    queryFn: async () => {
      if (moduleWatch === "") return [];

      const response = await getMenu(moduleWatch as string);
      const menu = formatSelectAdapter(response);
      return menu;
    },
  });

  const { data: dataOption = [], isFetching: isFetchingOption } = useQuery({
    queryKey: ["get-option", { menu }],
    queryFn: async () => {
      if (!menu) return [];

      const response = await getOption(menu as string);
      const option = formatSelectAdapter(response);
      return option;
    },
  });

  const { data: dataCompany, isFetching: isFetchingCompany } = useQuery({
    queryKey: ["get-companies"],
    queryFn: async () => {
      const response = await getCompanies();
      const companies = formatSelectAdapter(response);
      return companies;
    },
  });

  const { mutateAsync: onRegisterPermission, isPending: isPendingRegister } =
    useMutation({
      mutationKey: ["create-permits"],
      mutationFn: async () => {
        setLoader(true);
        return Promise.all(
          listPermission.map(async (permission) => {
            const data = formatRegisterPermission(permission, user.code);
            await registerPermission(data);
          })
        );
      },
      onSuccess: () => {
        setListPermission([]);
        reset();
        closePermissions();
        queryClient.invalidateQueries({ queryKey: ["get-users"] });
        toast.success("Permisos registrados correctamente");
      },
      onError: (error) => {
        toast.error(error.message);
      },
      onSettled: () => {
        setLoader(false);
      }
    });

  const { data: dataPermissions = [], isFetching: isFetchingPermissions } =
    useQuery({
      queryKey: ["get-permissions-all", { user: user?.code }],
      queryFn: async () => {
        if (!user.code) {
          return [];
        }

        const response = await getListPermissionsAll(user.code);

        const permissions = formatListPermissionsAdapter(response);

        return permissions;
      },
    });

  const { mutateAsync: registerUser, isPending: isPendingRegisterUser } =
    useMutation({
      mutationKey: ["addUser"],
      mutationFn: async (data: UserManageSchema) => {
        setLoader(true);
        // debugger;
        const body = formatAddUserAdapter(data);

        return await addUser(body);
      },
      onSuccess: async (user) => {
        // debugger;
        const newUser = formatUserList([user]);
        await setUser(newUser[0]);
        await onRegisterPermission();
        toast.success("Usuario registrado correctamente")
      },
      onError: ( error ) => {
        toast.error(error.message);
      },
      onSettled: () => {
        setLoader(false);
      }
    });

  const { mutateAsync: onDeletePermissionData, isPending:isPendingPermissionData } = useMutation({
    mutationKey: ["delite-permission"],
    mutationFn: async (permission: IPermission) => {
      if(dataPermissions.length === 1){
        throw new Error("Mínimo debe tener un permiso");
      }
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
      queryClient.invalidateQueries({queryKey: ["get-permissions-all"]})
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const isRegisteredAlredy = (data: RegisterPermissionSchema):boolean => {

    const isInLocal = listPermission.some(permission => {
      return +permission.module.value === +data.module && +permission.menu.value === +data.menu && +permission.option.value === +data.option && data.company.includes(+permission.company.value)
    });

    const isInServer = dataPermissions.some(permission => {
      return +permission.module.value === +data.module && +permission.menu.value === +data.menu && +permission.option.value === +data.option && data.company.includes(+permission.company.value)
    })

    return isInLocal || isInServer;
  }

  const onSubmit = (data: RegisterPermissionSchema) => {
    if (isRegisteredAlredy(data)) {
      toast.error("El permiso ya se encuentra registrado");
      return;
    }

    setListPermission((prev) => {
      const objectModule = dataModules.find(
        (module) => +module.value === +data.module
      );
      const objectMenu = dataMenu.find((menu) => +menu.value === +data.menu);
      const objectOption = dataOption.find(
        (option) => +option.value === +data.option
      );
      const objectCompany = data.company.map((company) => {
        return dataCompany.find((comp) => +comp.value === company);
      });
      if (objectCompany.length > 1) {
        const newPermissions = objectCompany.map((company) => {
          return {
            module: objectModule,
            menu: objectMenu,
            option: objectOption,
            company: company,
          };
        });

        return [...prev, ...newPermissions];
      }

      return [
        ...prev,
        {
          module: objectModule,
          menu: objectMenu,
          option: objectOption,
          company: {
            value: objectCompany[0].value,
            label: objectCompany[0].label,
          },
        },
      ];
    });
    reset();
    // onRegisterPermission();
  };

  const handleDeletePermission = (permission: IPermission) => {
    setListPermission((prev) => {
      return prev.filter((perm) => JSON.stringify(perm) !== JSON.stringify(permission));
    });
  };

  const handleAction = async () => {
    if (user.code) {
      await onRegisterPermission();
    } else {
      await registerUser({
        userName: user.user,
        dniNumber: user.dni,
        paternalSurname: user.patternalSurname,
        maternalSurname: user.maternalSurname,
        name: user.name,
        phone: user.cellphone,
        email: user.email,
        company: user.company != null ? String(user.company) : null,
      });
    }
  };

  useEffect(() => {
    if (!moduleWatch) {
      setValue("menu", "");
      setValue("option", "");
    }
  }, [moduleWatch]);

  useEffect(() => {
    if (!menu) {
      setValue("option", "");
    }
  }, [menu]);

  return {
    control,
    handleSubmit,
    isFetchinModules,
    dataModules,
    dataMenu,
    isFetchingMenu,
    dataOption,
    isFetchingOption,
    dataCompany,
    isFetchingCompany,
    onRegisterPermission,
    isPendingRegister,
    onSubmit,
    listPermission,
    handleDeletePermission,
    dataPermissions,
    isFetchingPermissions,
    isPendingRegisterUser,
    handleAction,
    onDeletePermissionData,
    isPendingPermissionData,
    isValid
  };
};
