import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllTipoServicio, deleteTipoServicio } from "../services/tipo-servicio.service";
import { toast } from "react-toastify";

export const useTipoServicioList = () => {
  const queryClient = useQueryClient();
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data: tipoServicios = [], isFetching } = useQuery({
    queryKey: ["notarias-tipo-servicios-list"],
    queryFn: async () => {
      const res = await getAllTipoServicio();
      return res.data ?? [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteTipoServicio({ id }),
    onSuccess: () => {
      toast.success("Tipo de servicio eliminado correctamente");
      queryClient.invalidateQueries({ queryKey: ["notarias-tipo-servicios-list"] });
      queryClient.invalidateQueries({ queryKey: ["notarias-tipo-servicios"] });
      setDeleteId(null);
    },
    onError: () => toast.error("Error al eliminar el tipo de servicio"),
  });

  return {
    tipoServicios,
    isFetching,
    deleteId,
    setDeleteId,
    handleDelete: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  };
};
