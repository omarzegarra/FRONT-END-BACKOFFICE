import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  proxiesPatrimoniesArrayDataSchemaSchema,
  ProxiesPatrimoniesArrayDataSchemaSchema,
} from "./schema/proxy.schema";
import { DEFAULT_PROXY_PATRIMONY_VALUES } from "../../const";
import { useProxyPatrimonyDataStore } from "./store/useProxyPatrimonyDataStore";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useProfessions } from "modules/customer-registration/hooks/customer-registration/useProfessions";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useGetGenres } from "modules/customer-registration/hooks/customer-registration/useGetGenres";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useGetDataByDocument } from "modules/customer-registration/hooks/customer-registration/useGetDataByDocument";
import { useUpdateEffect } from "@global/hooks/useUpdateEffect";

export const useProxyPatrimonyData = () => {
  const setIsCompleted = useProxyPatrimonyDataStore(
    (state) => state.setIsCompleted
  );
  const setProxies = useProxyPatrimonyDataStore((state) => state.setProxies);
  const proxiesArray = useProxyPatrimonyDataStore((state) => state.proxies);

  const formMethods = useForm<ProxiesPatrimoniesArrayDataSchemaSchema>({
    mode: "onChange",
    resolver: yupResolver(proxiesPatrimoniesArrayDataSchemaSchema),
    defaultValues: {
      proxies: proxiesArray,
    },
  });

  const { dataDocumentTypes: dataDocuments } = useDocumentTypes();
  const { data: statusCivilData = [] } = useGetStatusCivil();
  const { data: professionsData } = useProfessions();
  const { data: genresData = [] } = useGetGenres();
  const { onDocumentReniec } = useDocumentReniec();

  const { fields, append, remove } =
    useFieldArray<ProxiesPatrimoniesArrayDataSchemaSchema>({
      control: formMethods.control,
      name: "proxies",
    });

  const [openIndex, setOpenIndex] = useState(0);

  const handleChangeOpenIndex = (index: number) => {
    setOpenIndex(index);
  };

  // const { getReniecData, getSunatData, loadingReniec, loadingSunat } =
  //   useGetDataByDocument();

  const addProxy = () => {
    if (!formMethods.formState.isValid)
      return toast.error(
        "Complete todos los campos o corrija los que tengan errores para agregar otro apoderado"
      );
    append(DEFAULT_PROXY_PATRIMONY_VALUES);
    setOpenIndex(fields.length);
  };

  const removeProxy = (index: number) => {
    remove(index);
    setOpenIndex((prev) => prev - 1);
  };

  const submitAllForms = async (
    data: ProxiesPatrimoniesArrayDataSchemaSchema
  ) => {
    console.log(data);
    setProxies(data.proxies);
    setIsCompleted(true);
  };

  // useUpdateEffect(() => {
	// 	getReniecData({

	// 	})
	// }, []);

  return {
    addProxy,
    removeProxy,
    fields,
    handleChangeOpenIndex,
    openIndex,
    formMethods,
    handleSubmit: formMethods.handleSubmit(submitAllForms),
    dataDocuments,
    statusCivilData,
    professionsData,
    genresData,
  };
};
