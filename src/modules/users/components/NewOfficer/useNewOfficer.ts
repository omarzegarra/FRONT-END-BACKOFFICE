import { useForm } from "react-hook-form";
import { useUserStore } from "../UserManage/provider/useUserStore";
import {
  getCompaniesByOfficer,
  getListOfficersById,
  getOfficers,
  getOfficersByCompanyForCopy,
  getUsersListForCopy,
  registerOfficerBulk,
} from "modules/users/services/users.service";
import { useMutation, useQuery } from "@tanstack/react-query";
import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { useEffect, useState } from "react";
import { IOfficer } from "./interfaces/officer-interface";
import { formatOfficersAdapter } from "./adapter/list-officer.adapter";
import {
  registerOfficerSchema,
  RegisterOfficerSchema,
} from "./schema/register-officer.schema";
import {
  copyOfficerSchema,
  CopyOfficerSchema,
} from "./schema/copy-officer.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { formatRegisterOfficerBulk } from "./adapter/register-officer.adapter";
import { formatListOfficerById } from "./adapter/list-oficcer-by-id.adapter";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { queryClient } from "@global/providers";
import { toast } from "react-toastify";

export const useNewOfficer = () => {
  const user = useUserStore((state) => state.user);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const [listOfficer, setListOfficer] = useState<IOfficer[]>([]);
  const [isCopyMode, setIsCopyMode] = useState(false);

  const { control, handleSubmit, reset, watch, setValue } =
    useForm<RegisterOfficerSchema>({
      defaultValues: {
        company: "",
        officer: [],
      },
      resolver: yupResolver(registerOfficerSchema),
    });

  const {
    control: controlCopy,
    handleSubmit: handleSubmitCopy,
    reset: resetCopy,
    watch: watchCopy,
  } = useForm<CopyOfficerSchema>({
    defaultValues: { companyCopy: "", userCopy: "" },
    resolver: yupResolver(copyOfficerSchema),
  });

  const watchCompany = watch("company");
  const watchOfficer = watch("officer") as string[];
  const watchUserCopy = watchCopy("userCopy");
  const watchCompanyCopy = watchCopy("companyCopy");

  const { data: dataCompany, isFetching: isFetchingCompany } = useQuery({
    queryKey: ["get-companies", "officer"],
    queryFn: async () => {
      const response = await getCompaniesByOfficer();
      const companies = formatSelectAdapter(response);
      return companies;
    },
  });

  const { data: dataOfficer = [], isFetching: isFetchingOfficer } = useQuery({
    queryKey: ["get-officers", { company: watchCompany }],
    queryFn: async () => {
      if (!watchCompany) {
        return [];
      }

      const response = await getOfficers(watchCompany);
      const officers = formatOfficersAdapter(response);
      return officers;
    },
  });

  const { data: dataUsers = [], isFetching: isFetchingUsers } = useQuery({
    queryKey: ["get-all-users-for-copy"],
    queryFn: async () => {
      const response = await getUsersListForCopy();
      return response.map((u) => ({
        label: u.nombres,
        value: u.codusu.toString(),
      }));
    },
    enabled: isCopyMode,
  });

  const {
    data: dataOfficersToCopy = [],
    isFetching: isFetchingOfficersToCopy,
    isFetched: isOfficersCopyFetched,
  } = useQuery({
    queryKey: ["get-officers-to-copy", { user: watchUserCopy, company: watchCompanyCopy }],
    queryFn: async () => {
      const response = await getOfficersByCompanyForCopy({
        codusu: +watchUserCopy,
        codemp: +watchCompanyCopy,
      });
      return formatListOfficerById(response);
    },
    enabled: !!watchUserCopy && !!watchCompanyCopy && isCopyMode,
  });

  const {
    mutateAsync: onRegisterOfficer,
    isPending: isPendingRegisterOfficer,
  } = useMutation({
    mutationKey: ["register-officer"],
    mutationFn: () => {
      setLoader(true);
      const bulkData = formatRegisterOfficerBulk(listOfficer, user.code);
      return registerOfficerBulk(bulkData);
    },
    onSuccess: () => {
      setListOfficer([]);
      queryClient.invalidateQueries({ queryKey: ["get-officers-by-id"] });
      toast.success("Funcionarios registrados correctamente");
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { data: dataOfficerById = [], isFetching: isFetchingOfficerById } =
    useQuery({
      queryKey: ["get-officers-by-id", { user: user.code }],
      queryFn: async () => {
        const response = await getListOfficersById(user.code);
        const officers = formatListOfficerById(response);
        return officers;
      },
    });

  const toggleMode = () => {
    setIsCopyMode((prev) => !prev);
    reset();
    resetCopy();
  };

  const deleteOfficer = (officer: IOfficer) => {
    const newList = listOfficer.filter(
      (of) => JSON.stringify(of) !== JSON.stringify(officer)
    );
    setListOfficer(newList);
  };

  const isOfficerAlready = (officerValue: string, companyValue: string): boolean => {
    const isInLocal = listOfficer.some(
      (of) =>
        +of.officer.value === +officerValue &&
        +of.company.value === +companyValue
    );
    const isInServer = dataOfficerById.some(
      (of) =>
        +of.officer.value === +officerValue &&
        +of.company.value === +companyValue
    );
    return isInLocal || isInServer;
  };

  const onSubmit = (data: RegisterOfficerSchema) => {
    const selectedOfficers = data.officer as string[];

    const duplicates: string[] = [];
    const toAdd: IOfficer[] = [];

    for (const officerValue of selectedOfficers) {
      if (isOfficerAlready(officerValue, data.company)) {
        const found = dataOfficer.find((o) => o.value === officerValue);
        duplicates.push(found?.label ?? officerValue);
      } else {
        const objectCompany = dataCompany?.find(
          (c) => +c.value === +data.company
        );
        const objectOfficer = dataOfficer.find((o) => o.value === officerValue);
        if (objectCompany && objectOfficer) {
          toAdd.push({
            company: objectCompany,
            officer: objectOfficer,
            profile: { label: "FUNCIONARIO", value: "2" },
          });
        }
      }
    }

    if (duplicates.length > 0) {
      toast.warning(
        `Los siguientes ya están registrados y fueron omitidos: ${duplicates.join(", ")}`
      );
    }

    if (toAdd.length > 0) {
      setListOfficer((prev) => [...prev, ...toAdd]);
    }

    reset();
  };

  const onSubmitCopy = (_data: CopyOfficerSchema) => {
    if (dataOfficersToCopy.length === 0) {
      toast.warning(
        "El usuario seleccionado no tiene funcionarios en la empresa elegida"
      );
      return;
    }

    const duplicates: string[] = [];
    const toAdd: IOfficer[] = [];

    for (const officer of dataOfficersToCopy) {
      if (isOfficerAlready(officer.officer.value, officer.company.value)) {
        duplicates.push(officer.officer.label);
      } else {
        toAdd.push(officer);
      }
    }

    if (duplicates.length > 0) {
      toast.warning(
        `Los siguientes ya están registrados y fueron omitidos: ${duplicates.join(", ")}`
      );
    }

    if (toAdd.length > 0) {
      setListOfficer((prev) => [...prev, ...toAdd]);
      toast.success(`${toAdd.length} funcionario(s) copiado(s) correctamente`);
    }

    resetCopy();
  };

  useEffect(() => {
    if (!watchCompany) {
      setValue("officer", []);
    }
  }, [watchCompany]);

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompany,
    isFetchingCompany,
    listOfficer,
    deleteOfficer,
    dataOfficer,
    isFetchingOfficer,
    onRegisterOfficer,
    isPendingRegisterOfficer,
    dataOfficerById,
    isFetchingOfficerById,
    isCopyMode,
    toggleMode,
    controlCopy,
    handleSubmitCopy,
    onSubmitCopy,
    dataUsers,
    isFetchingUsers,
    isFetchingOfficersToCopy,
    selectedOfficersCount: watchOfficer.length,
    officersCopyCount: dataOfficersToCopy.length,
    isOfficersCopyFetched,
  };
};
