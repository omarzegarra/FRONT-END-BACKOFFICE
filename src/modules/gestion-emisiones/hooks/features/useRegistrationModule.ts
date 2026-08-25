import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import {
  getEmisionDetalle,
  getInversionistasPorNemonico,
} from "modules/gestion-emisiones/services/emisionDetalle.service";
import { adaptDetalleToFormData } from "modules/gestion-emisiones/adapters/emisiones.adapter";
import { useEditEmisionMutation } from "modules/gestion-emisiones/hooks/mutations/useEditEmisionMutation";
import { useAuthStore } from "@global/store/auth/useAuthStore";

const TIPOS_INSTRUMENTO_MAP: Record<string, string> = {
  W: "Bono de Titulización",
  Q: "ICP Titulizado",
  D: "Bono de descuento",
};

export const useRegistrationModule = (
  patrimonioSlug: string,
  emisionId?: string,
) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [initialData, setInitialData] = useState<any>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const { mutate: editEmision, isPending: isEditingEmision } =
    useEditEmisionMutation();
  const usuario = useAuthStore((state) => state.user);

  const { isLoading: isLoadingDetalle, data: detalleData } = useQuery({
    queryKey: ["emision-edicion", emisionId],
    enabled: !!emisionId,
    queryFn: async () => {
      try {
        const detalleRes = await getEmisionDetalle(emisionId!);
        const detalle = detalleRes?.data?.data ?? detalleRes?.data ?? null;
        if (!detalle) {
          setLoadError("No se encontró la emisión solicitada.");
          return null;
        }
        const estadoStr = String(detalle.estado || "").trim();
        if (
          estadoStr === "Autorizado" ||
          estadoStr === "Vigente" ||
          detalle.FEST24 === 1
        ) {
          setLoadError(
            "Esta emisión se encuentra Aprobada (Vigente) y no se puede editar.",
          );
          return null;
        }
        let inversionistas: any[] = [];
        try {
          const invRes = await getInversionistasPorNemonico(emisionId!);
          inversionistas = invRes?.data?.data ?? invRes?.data ?? [];
        } catch {
          inversionistas = [];
        }
        const mapped: any = adaptDetalleToFormData(detalle, inversionistas);
        const nombreEmisor = detalle?.nombreEmisor ?? "";
        if (nombreEmisor) {
          mapped.nombreEmisor = nombreEmisor;
        }
        setLoadError(null);
        return mapped;
      } catch (e: any) {
        const msg =
          e?.response?.data?.message ||
          e?.message ||
          "No se pudo cargar la emisión para edición.";
        setLoadError(msg);
        return null;
      }
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (detalleData) {
      setInitialData(detalleData);
    }
  }, [detalleData]);

  const handleFinish = (data: any) => {
    queryClient.invalidateQueries({ queryKey: ["emisiones"] });
    const monedaRegistrada = data.tipoMoneda === "2" ? "USD" : "PEN";
    router.push(
      `/intranet/gestion-emisiones/emisiones/${patrimonioSlug}?success=true&moneda=${monedaRegistrada}`,
    );
  };

  const handleEditFinish = (data: any, nemonico: string) => {
    return new Promise<void>((resolve, reject) => {
      const inversionistas = data.investors || [];
      editEmision(
        {
          formData: data,
          inversionistas,
          codpatrim: patrimonioSlug.replace("PATRIM", ""),
          nemonico,
          usuario: usuario || "SISTEMA",
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ["emisiones"],
            });
            resolve();
          },
          onError: (e: any) => {
            reject(e);
          },
        },
      );
    });
  };

  const handleCancel = () => {
    router.back();
  };

  return {
    initialData,
    isLoadingDetalle,
    isLoading: isLoadingDetalle,
    isEditingEmision,
    loadError,
    handleFinish,
    handleEditFinish,
    handleCancel,
  };
};
