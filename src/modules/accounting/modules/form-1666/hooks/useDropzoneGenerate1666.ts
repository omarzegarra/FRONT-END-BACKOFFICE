import React from "react";
import { useForm } from "react-hook-form";
import {
  fileGenerateForm166Schema,
  FileGenerateForm166Schema,
} from "../schema/form1666.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { generateFromExcel } from "../service/form1666.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useDropzoneGenerate1666 = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const formDropzoneGenerate1666 = useForm<FileGenerateForm166Schema>({
    defaultValues: {
      year: null,
      month: null,
      file: null,
    },
    mode: "all",
    resolver: yupResolver(fileGenerateForm166Schema),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["generate-from-excel"],
    mutationFn: async (data: FileGenerateForm166Schema) => {
      setLoader(true);
      const formdata = new FormData();
      const [year, month] = data.month.split("-");
      formdata.append("file", data.file);
      formdata.append("anio", year);
      formdata.append("mes", month);
      const response = await generateFromExcel(formdata);
      return response;
    },
    onSuccess: (data) => {
      const disposition = data.headers["content-disposition"];

      let filename = "formulario-1666";

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }
      downloadFile(data.data, filename);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: FileGenerateForm166Schema) => {
    await mutateAsync(data);
  };

  return {
    control: formDropzoneGenerate1666.control,
    handleSubmit: formDropzoneGenerate1666.handleSubmit(onSubmit),
    isValid: formDropzoneGenerate1666.formState.isValid,
    formDropzoneGenerate1666,
  };
};
