import { useForm } from "react-hook-form";
import { AddPuntoAgendaFormSchema, addPuntoAgendaFormSchema } from "../../schema/add-punto-agenda.schema";
import { DEFAULT_VALUES_PUNTO_AGENDA } from "../../const";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { savePuntoAgenda } from "../../service/puntos-agenda.service";
import { IRegisterAgendaItemFormBody } from "../../interface/puntos-agenda";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";
import { formatSchemaToAddPuntoAgendaBody } from "../../adapter/puntos-agenda";
import { useGetListConfiguredFunds } from "../../hooks/useGetListConfiguredFunds";
import { useState } from "react";

export const useAddPuntoAgendaForm = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { modalAddPuntoAgenda: { closeModal } } = usePuntosAgendaContext();

  const [search, setSearch] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch
  } = useForm<AddPuntoAgendaFormSchema>({
    defaultValues: DEFAULT_VALUES_PUNTO_AGENDA,
    mode: "all",
    resolver: yupResolver(addPuntoAgendaFormSchema),
  });

  const year = watch("year");

  const {fundList, isFetchingFundList} = useGetListConfiguredFunds(year, search);

  const { mutateAsync } = useMutation({
    mutationFn: (body: IRegisterAgendaItemFormBody) => {
      setLoader(true);
      return savePuntoAgenda(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["getListPuntosAgenda"] });
      queryClient.invalidateQueries({ queryKey: ["saf-list-fund-agenda"] });
      closeModal();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: AddPuntoAgendaFormSchema) => {
    const body = formatSchemaToAddPuntoAgendaBody(data);
    await mutateAsync(body);
  };

  return {
    control,
    errors,
    isValid: isValid,
    handleSubmit: handleSubmit(onSubmit),
    setSearch,
    fundList,
    isFetchingFundList,
  };
}
