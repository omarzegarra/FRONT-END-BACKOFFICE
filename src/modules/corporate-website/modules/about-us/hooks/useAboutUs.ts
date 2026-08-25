import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  aboutUsSchema,
  AboutUsSchemaType,
} from "../../../schemas/about-us.schema";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { getAboutUsData, saveAboutUsData } from "../services/about-us.service";
import { getAboutUsDefaultValues } from "../utils";
import { mapResponseToForm } from "../adapters/response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";

function getFirstValidationMessage(errors: unknown): string | null {
  if (errors == null || typeof errors !== "object") return null;
  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;
  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

export const useAboutUs = (enabled: boolean = true) => {
  const queryClient = useQueryClient();

  const {
    data: response,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.aboutUs,
    queryFn: getAboutUsData,
    enabled,
  });

  const methods = useForm<AboutUsSchemaType>({
    resolver: yupResolver(aboutUsSchema),
    defaultValues: getAboutUsDefaultValues(),
  });

  useEffect(() => {
    if (!enabled) return;
    if (response?.data) {
      const mappedData = mapResponseToForm(response.data);
      methods.reset(mappedData);
    }
  }, [response, methods, enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (isQueryError) {
      toast.error("No se pudo cargar la configuración de Nosotros.");
    }
  }, [isQueryError, enabled]);

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-about-us"],
    mutationFn: ({ data }: { data: AboutUsSchemaType }) =>
      saveAboutUsData({ data }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.aboutUs,
      });
      toast.success("¡Datos de Nosotros guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving about us data:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar los datos.",
      );
    },
  });

  const onSubmit = async (data: AboutUsSchemaType) => {
    saveMutation.mutate({ data });
  };

  const onError = (errors: unknown) => {
    if (process.env.NODE_ENV === "development") {
      console.error("Validation Errors:", errors);
    }
    const firstMessage = getFirstValidationMessage(errors);
    toast.warning(
      firstMessage ||
        "Complete los campos requeridos antes de guardar. Revise los datos del formulario.",
    );
  };

  const isLoading = isQueryLoading || saveMutation.isPending;

  const onQuickSave = () => {
    const currentValues = methods.getValues();
    saveMutation.mutate({ data: currentValues });
  };

  return {
    methods,
    onSubmit: methods.handleSubmit(onSubmit, onError),
    onQuickSave,
    isLoading,
  };
};
