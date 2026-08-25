"use client";

import { RegistrationLayout } from "../components/RegistrationLayout";
import { useRegistrationModule } from "modules/gestion-emisiones/hooks/features/useRegistrationModule";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";
import { RegistrationLoadingView } from "../components/RegistrationLoadingView";
import { RegistrationErrorView } from "../components/RegistrationErrorView";
import { useAuthStore } from "@global/store/auth/useAuthStore";

interface Props {
  patrimonioSlug: string;
  emisionId?: string;
}

export const RegistrationModuleContainer = ({
  patrimonioSlug,
  emisionId,
}: Props) => {
  const { initialData, loadError, isLoading, handleFinish, handleCancel } =
    useRegistrationModule(patrimonioSlug, emisionId);

  const { data: patrimonios = [], isLoading: isLoadingPatrimonios } =
    usePatrimoniosQuery();
  const patrimonioEncontrado = patrimonios.find(
    (p) => p.value === patrimonioSlug,
  );
  const codsubg = patrimonioEncontrado?.codsubg.trim();
  const patrimonioLabel = patrimonioEncontrado?.label ?? patrimonioSlug;

  const isEdit = !!emisionId;
  const usuario = useAuthStore((state) => state.user);

  if (isEdit && isLoading) return <RegistrationLoadingView />;
  if (isEdit && loadError)
    return (
      <RegistrationErrorView
        error={loadError}
        patrimonioSlug={patrimonioSlug}
      />
    );
  if (isEdit && !initialData) {
    return null;
  }

  return (
    <RegistrationLayout
      patrimonio={patrimonioLabel}
      onCancel={handleCancel}
      onFinish={handleFinish}
      initialData={initialData}
      codsubg={codsubg}
      emisionId={emisionId}
      mode={isEdit ? "edit" : "create"}
      isPatrimonioLoading={isLoadingPatrimonios}
      usuario={usuario ?? ""}
    />
  );
};
