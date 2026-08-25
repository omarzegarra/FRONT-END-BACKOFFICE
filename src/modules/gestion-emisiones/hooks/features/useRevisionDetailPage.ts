import { useRouter } from "next/navigation";
import { useRevisionDetailQuery } from "modules/gestion-emisiones/hooks/queries/useRevisionDetailQuery";
import { useRevisionDetailMutations } from "modules/gestion-emisiones/hooks/mutations/useRevisionDetailMutations";

export const useRevisionDetailPage = (
  patrimonioSlug: string,
  emisionId: string,
) => {
  const router = useRouter();
  const { data, isLoading } = useRevisionDetailQuery(emisionId);
  const { aprobar, isAproving, rechazar, isRejecting } =
    useRevisionDetailMutations(emisionId);

  const handleBack = () => {
    router.push(`/intranet/gestion-emisiones/revision/${patrimonioSlug}`);
  };

  const handleAprobar = async () => {
    try {
      await aprobar();
    } catch (error) {
      console.error("[Gestión de emisiones] aprobación de emisión", error);
    }
  };

  const handleRechazar = async (motivo?: string) => {
    try {
      await rechazar(motivo);
      router.replace(`/intranet/gestion-emisiones/revision/${patrimonioSlug}`);
    } catch (error) {
      console.error("[Gestión de emisiones] rechazo de emisión", error);
    }
  };

  const emisionData = data
    ? { ...data.emision, investors: data.inversionistas }
    : null;

  return {
    emisionData,
    isLoading,
    isAproving,
    isRejecting,
    handleBack,
    handleAprobar,
    handleRechazar,
  };
};
