import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { homeSchema, HomeSchemaType } from "../../../schemas/home.schema";
import { useEffect } from "react";
import {
  getHomeData,
  saveHomeData,
} from "../services/home.service";
import { getHomeDefaultValues } from "../utils";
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

export const useHome = (enabled: boolean = true) => {
  const queryClient = useQueryClient();

  const {
    data: response,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.home,
    queryFn: () => getHomeData(),
    enabled,
  });

  const methods = useForm<HomeSchemaType>({
    resolver: yupResolver(homeSchema),
    defaultValues: getHomeDefaultValues(),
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
      toast.error("No se pudo cargar la configuración de Inicio.");
    }
  }, [isQueryError, enabled]);

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-home"],
    mutationFn: (data: HomeSchemaType) => saveHomeData(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.home,
      });
      toast.success("¡Datos de Inicio guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving home data:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar los datos.",
      );
    },
  });

  const onSubmit = async (data: HomeSchemaType) => {
    saveMutation.mutate(data);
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

  return {
    methods,
    onSubmit: methods.handleSubmit(onSubmit, onError),
    onQuickSave: async () => {
      const isValid = await methods.trigger();
      if (isValid) {
        saveMutation.mutate(methods.getValues());
      }
    },
    isLoading,
  };
};
