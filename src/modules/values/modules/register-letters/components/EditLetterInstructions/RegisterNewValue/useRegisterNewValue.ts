import { useAuthStore } from "@global/store/auth/useAuthStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useRegisterLetterProvider } from "../../../providers/RegisterLetterProvider";
import { editLetterFormSchema, EditLetterFormSchema } from "../../../schemas/letter-instruction.schema";
import { DEFAULT_VALUE_FORM_NEWVALUES } from "modules/values/consts";
import { getApplications, getInvestments, registerNewValue, updateNewValue } from "modules/values/services/values.service";
import { formatSelectApplicationsAdapter, formatSelectInvestmentAdapter, formatSelectObligorsAdapter } from "../../../adapter/format-select-register-value.adapter";
import { getObligors } from "modules/values/services/letter.service";
import { IBodyRegisterNewValueRequest, IBodyUpdateValueRequest } from "modules/values/interfaces/request/register-new-value.interface";
import { IEditLetterForm } from "modules/values/interfaces/edit-letter-form-interface";
import { formatCustodyToFormSchema, formatNewValueAdapter } from "../../../adapter/format-new-value.adapter";

export const useRegisterNewValue = () => {
  const [searchInvestment, setSearchInvestment] = useState("");
  const [listApplications, setListApplications] = useState([]);
  const [searchObligor, setSearchObligors] = useState("");
  const { valueData, onReset, isEdit } = useRegisterLetterProvider();

  const user = useAuthStore((state) => state.user);
  const {
    slug: [companyCode, letterCode],
  } = useParams<{ slug: string[]; }>();
  const queryClient = useQueryClient();


  const { control, handleSubmit, watch, setValue, reset, formState: { isValid } } = useForm<EditLetterFormSchema>({
    mode: "all",
    defaultValues: DEFAULT_VALUE_FORM_NEWVALUES,
    resolver: yupResolver(editLetterFormSchema),
  });

  const handleResetForm = () => {
    reset(DEFAULT_VALUE_FORM_NEWVALUES);
    onReset();
  };

  const watchInvestment = watch("investment");

  const { data: dataInvestment = [], isFetching: isFetchingInvestment } =
    useQuery({
      queryKey: ["get-investments", searchInvestment],
      queryFn: async () => {
        if (!searchInvestment) return [];

        const response = await getInvestments(searchInvestment);
        const data = formatSelectInvestmentAdapter(response.data);
        setListApplications(data);
        return response.data;
      },
    });

  const { data: dataApplication = [], isFetching: isFetchingApplication } =
    useQuery({
      queryKey: ["get-applications"],
      queryFn: async () => {
        const response = await getApplications();
        const data = formatSelectApplicationsAdapter(response.data);
        return data;
      },
    });

  const { data: dataObligor = [], isFetching: isFetchingObligor } = useQuery({
    queryKey: ["get-obligors", searchObligor],
    queryFn: async () => {
      if (!searchObligor) return [];
      const response = await getObligors(searchObligor);
      const data = formatSelectObligorsAdapter(response.data);
      return data;
    },
  });

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["create-new-value"],
    mutationFn: (data: IBodyRegisterNewValueRequest) => registerNewValue(data),
    onSuccess: (data) => {
      setValue("number", data.data.codValor.toString());
      queryClient.invalidateQueries({ queryKey: ["edit-instruction"] });
      toast.success(data.message, {
        autoClose: 2000,
        position: "top-right"
      });
    },
    onError: (error) => {
      toast.error(error.message, {
        autoClose: 2000,
        position: "top-right"
      });
    }
  });

  const { mutateAsync: mutateUpdate, isPending: isPendingUpdate } = useMutation({
    mutationKey: ["update-new-value"],
    mutationFn: (data: IBodyUpdateValueRequest) => updateNewValue(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["edit-instruction"] });
      toast.success(data.message, {
        autoClose: 2000,
        position: "top-right"
      });
    },
    onError: (error) => {
      toast.error(error.message, {
        autoClose: 2000,
        position: "top-right"
      });
    }
  });

  const onSubmit = (data: IEditLetterForm) => {
    const body = formatNewValueAdapter(data);

    if (isEdit) {
      mutateUpdate({
        ...body,
        usuario: user,
        codEmpresa: +companyCode,
        codCarta: +letterCode,
        codValor: valueData.valueCode
      });
      return;
    }

    mutateAsync({
      ...body,
      usuario: user,
      codEmpresa: +companyCode,
      codCarta: +letterCode
    });
  };

  const findInvestment = useCallback((value: string) => {
    const investment = dataInvestment.find(app => app.nemonico === value);
    setValue("type", investment?.tipoInversion || "");
    setValue("currencyType", investment?.codMoneda || "");
  },[dataInvestment, setValue]);

  useEffect(() => {
    if (!watchInvestment) {
      setValue("type", "");
      setValue("currencyType", "");
      return;
    }
    findInvestment(watchInvestment);
  }, [watchInvestment, findInvestment, setValue]);

  useEffect(() => {
    if (valueData) {
      const data = formatCustodyToFormSchema(valueData);
      reset(data);

      setSearchInvestment(data.investment);
      setSearchObligors(data.required);
      findInvestment(data.investment);
    }
  }, [valueData, reset, findInvestment]);


  return {
    control,
    onSubmit,
    handleSubmit,
    dataInvestment,
    isFetchingInvestment,
    setSearchInvestment,
    searchInvestment,
    isFetchingApplication,
    dataApplication,
    listApplications,
    handleResetForm,
    isDisabled: !isValid || isPending || isPendingUpdate,
    dataObligor,
    isFetchingObligor,
    searchObligor,
    setSearchObligors,
    isEdit
  };
};
