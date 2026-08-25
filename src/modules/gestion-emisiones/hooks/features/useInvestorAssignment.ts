import { useState } from "react";
import { useCreateEmisionMutation } from "modules/gestion-emisiones/hooks/mutations/useCreateEmisionMutation";
import { useEditEmisionMutation } from "modules/gestion-emisiones/hooks/mutations/useEditEmisionMutation";

export type AssignmentMode = "create" | "edit";

interface Params {
  mode?: AssignmentMode;
  nemonico?: string;
  codpatrim?: string | number;
  usuario?: string;
}

const normalizeInvestor = (inv: any) => ({
  ...inv,
  quantity: inv.quantity ?? inv.cantidadAsignada ?? 0,
});

export const useInvestorAssignment = (
  emissionData: any,
  codsubg: string | number,
  params?: Params,
) => {
  const mode = params?.mode ?? "create";
  const [selected, setSelected] = useState<any[]>(() =>
    (emissionData?.investors ?? []).map(normalizeInvestor),
  );
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nemonicoCreado, setNemonicoCreado] = useState<string | null>(null);

  const createMutation = useCreateEmisionMutation();
  const editMutation = useEditEmisionMutation();

  const handleAddInvestors = (investors: any[]) => {
    setSelected((prev) => {
      const existingIds = new Set(prev.map((i) => i.id));
      const newOnes = investors.filter((i) => !existingIds.has(i.id));
      return [
        ...prev,
        ...newOnes.map((i) => ({
          ...i,
          quantity: i.cantidadDisponible ?? 0,
        })),
      ];
    });
    setIsModalOpen(false);
  };

  const handleRemoveInvestor = (id: string) => {
    setSelected((prev) => prev.filter((i) => i.id !== id));
  };

  const handleUpdateQuantity = (id: string, value: number) => {
    setSelected((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: value } : i)),
    );
  };

  const handleRegister = async () => {
    if (!emissionData) return;
    setError(null);
    try {
      if (mode === "create") {
        const result = await createMutation.mutateAsync({
          formData: { ...emissionData, investors: selected },
          inversionistas: selected,
          codpatrim: String(codsubg),
          usuario: params?.usuario ?? "",
        });
        const codEmision =
          result?.data?.[0]?.codEmision ?? result?.[0]?.codEmision;
        if (codEmision) setNemonicoCreado(codEmision);
      } else {
        await editMutation.mutateAsync({
          formData: { ...emissionData, investors: selected },
          inversionistas: selected,
          codpatrim: String(codsubg),
          nemonico: params?.nemonico ?? "",
          usuario: params?.usuario ?? "",
        });
      }
      setSuccess(true);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e?.message ?? "Error al guardar");
    }
  };

  const handleFinish = (onFinish?: (data?: any) => void) => {
    setSuccess(false);
    setNemonicoCreado(null);
    setSelected([]);
    onFinish?.(selected);
  };

  return {
    assignedInvestors: selected,
    isModalOpen,
    setIsModalOpen,
    isSuccessModalOpen: success,
    nemonicoCreado,
    isPending: createMutation.isPending || editMutation.isPending,
    error,
    handleAddInvestors,
    handleRemoveInvestor,
    handleUpdateQuantity,
    handleRegister,
    handleFinish,
  };
};
