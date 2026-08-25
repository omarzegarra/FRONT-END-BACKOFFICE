import { useForm } from "react-hook-form";
import { AddPuntoAgendaFormSchema, addPuntoAgendaFormSchema } from "../../schema/add-punto-agenda.schema";
import { DEFAULT_VALUES_PUNTO_AGENDA } from "../../const";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updatePuntoAgenda } from "../../service/puntos-agenda.service";
import { IGetPuntoAgendaDataFormatted, IUpdateAgendaItemFormBody } from "../../interface/puntos-agenda";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";
import { formatSchemaToUpdatePuntoAgendaBody } from "../../adapter/puntos-agenda";
import { useGetListConfiguredFunds } from "../../hooks/useGetListConfiguredFunds";
import { useState } from "react";


export const useEditPuntoAgendaForm = (puntoAgenda: IGetPuntoAgendaDataFormatted) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { modalEditPuntoAgenda: { closeModal }, selectedPuntoAgendaId: id } = usePuntosAgendaContext();
  const [search, setSearch] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch
  } = useForm<AddPuntoAgendaFormSchema>({
    defaultValues: {
      ...DEFAULT_VALUES_PUNTO_AGENDA,
      year: puntoAgenda?.year || "",
      description: puntoAgenda?.description || "",
      quorumType: puntoAgenda?.quorumType || "",
      derechoSep: puntoAgenda.derechoSep === 'S' ? true : false,
      closeConfig: puntoAgenda.closedConfig === 'S' ? true : false,
      fundCodes: puntoAgenda?.fundCodes || [],
    },
    mode: "all",
    resolver: yupResolver(addPuntoAgendaFormSchema),
  });

  const year = watch("year");

  const {fundList, isFetchingFundList} = useGetListConfiguredFunds(year, search);

  const { mutateAsync } = useMutation({
    mutationFn: (body: IUpdateAgendaItemFormBody) => {
      setLoader(true);
      return updatePuntoAgenda(body);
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
    const body = formatSchemaToUpdatePuntoAgendaBody(data, id);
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
