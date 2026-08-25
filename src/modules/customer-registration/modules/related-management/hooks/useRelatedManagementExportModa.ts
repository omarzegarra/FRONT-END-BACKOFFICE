import {
  RelatedExport,
  relatedExportSchema,
} from "../schema/related-export-schema";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { exportMasiveRelated } from "../services/related-management.service";
import { useRelatedStore } from "../store/useRelatedStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

const DEFAULT_VALUES = {
  fromDate: "",
  toDate: "",
};

export const useRelatedManagementExportModal = (onClose: () => void) => {
  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
    watch,
  } = useForm<RelatedExport>({
    mode: "onChange",
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(relatedExportSchema),
  });

  const fromDate = watch("fromDate");

  const handleClose = () => {
    reset(DEFAULT_VALUES);
    onClose();
  };

  const { mutateAsync, isPending } = useMutation({
    mutationFn: exportMasiveRelated,
    onSuccess: (data) => {
      let fileName = "";
      const contentDisposition = data.headers["content-disposition"];
      if (contentDisposition) {
        const utf8Match = contentDisposition.match(
          /filename\*\=UTF-8''([^;]+)/,
        );
        const normalMatch = contentDisposition.match(/filename="?([^"]+)"?/);

        if (utf8Match?.[1]) {
          fileName = decodeURIComponent(utf8Match[1]);
        } else if (normalMatch?.[1]) {
          fileName = normalMatch[1];
        }
      }

      downloadFile(data.data, fileName);
      toast.success("Reporte exportado correctamente");
      handleClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  const { urlParams } = useRelatedStore();
  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const onSubmit = async (data: RelatedExport) => {
    await mutateAsync({
      startDate: data.fromDate,
      endDate: data.toDate,
      codUsuario,
      codModulo,
      codOpcion,
      ...urlParams,
    });
  };

  return {
    control,
    handleSubmit,
    isValid,
    isPending,
    onSubmit,
    handleClose,
    fromDate,
  };
};
