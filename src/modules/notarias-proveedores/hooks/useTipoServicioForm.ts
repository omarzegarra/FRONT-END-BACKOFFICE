import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTipoServicio, insertTipoServicio, updateTipoServicio } from "../services/tipo-servicio.service";
import { toast } from "react-toastify";

interface ITipoServicioFormData {
  nombre: string;
  co_cuenta_cont: string;
}

export const useTipoServicioForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const queryClient = useQueryClient();

  const { data: tipoServicio, isFetching: loading } = useQuery({
    queryKey: ["notarias-tipo-servicio-detail", idParam],
    queryFn: async () => {
      const res = await getTipoServicio({ id: Number(idParam) });
      return res.data;
    },
    enabled: Boolean(idParam),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ITipoServicioFormData>({
    defaultValues: { nombre: "", co_cuenta_cont: "" },
  });

  useEffect(() => {
    if (tipoServicio) {
      reset({
        nombre: tipoServicio.nombre ?? "",
        co_cuenta_cont: tipoServicio.co_cuenta_cont ?? "",
      });
    }
  }, [tipoServicio]);

  const saveMutation = useMutation({
    mutationFn: (data: ITipoServicioFormData) => {
      const payload = { ...data, ...(idParam ? { id: Number(idParam) } : {}), usuCrea: "SYSTEM" };
      return idParam ? updateTipoServicio(payload) : insertTipoServicio(payload);
    },
    onSuccess: () => {
      toast.success(idParam ? "Actualizado correctamente" : "Creado correctamente");
      queryClient.invalidateQueries({ queryKey: ["notarias-tipo-servicios-list"] });
      queryClient.invalidateQueries({ queryKey: ["notarias-tipo-servicios"] });
      router.push("/intranet/notarias/tipo-servicio");
    },
    onError: () => toast.error("Error al guardar"),
  });

  const onSubmit = (data: ITipoServicioFormData) => saveMutation.mutate(data);

  return {
    control,
    handleSubmit,
    errors,
    onSubmit,
    isSaving: saveMutation.isPending,
    isEditing: Boolean(idParam),
    loading,
    router,
  };
};
