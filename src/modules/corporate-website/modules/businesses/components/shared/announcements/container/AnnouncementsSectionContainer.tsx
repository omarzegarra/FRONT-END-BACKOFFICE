"use client";

import { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { deleteAnnouncementById } from "../../../../services/announcements.service";
import { corporateWebsiteQueryKeys } from "../../../../../../constants/query-keys";
import { AnnouncementsList } from "../components/AnnouncementsList";
import type { AnnouncementsSectionProps } from "../interfaces/AnnouncementsSectionProps";
import type { AnnouncementItem } from "../../../../interfaces/BusinessProfile";

const NEW_ANNOUNCEMENT: AnnouncementItem = {
  statusActive: false,
  title: "",
  description: "",
  publishNow: true,
  publishFromDate: "",
  publishFromTime: "",
  showUntilDate: "",
  showUntilTime: "",
  logoUrl: null,
};

export const AnnouncementsSectionContainer = ({
  data,
  onChange,
  companyId,
}: AnnouncementsSectionProps) => {
  const items = data?.items ?? [];
  const queryClient = useQueryClient();

  const { onUpload, onDelete } = useFileUpload({
    prefix: companyId
      ? `company-announcement-${companyId}-logo`
      : "company-announcement-logo",
    successMessage: "Logo del comunicado subido correctamente",
    deleteSuccessMessage: "Logo del comunicado eliminado correctamente",
  });

  const handleItemChange = useCallback(
    (index: number) => (patch: Partial<AnnouncementItem>) => {
      const activating = patch.statusActive === true;
      const next = items.map((it, i) => {
        const updated = i === index ? { ...it, ...patch } : it;
        if (activating && i !== index) return { ...updated, statusActive: false };
        return updated;
      });
      onChange({ items: next });
    },
    [items, onChange],
  );

  const handleAddItem = useCallback(() => {
    onChange({ items: [...items, { ...NEW_ANNOUNCEMENT }] });
  }, [items, onChange]);

  const deleteMutation = useMutation({
    mutationFn: (comunicadoId: number) => deleteAnnouncementById(comunicadoId),
    onSuccess: (_, comunicadoId) => {
      onChange({ items: items.filter((it) => it.comunicadoId !== comunicadoId) });
      if (companyId) {
        queryClient.invalidateQueries({
          queryKey: corporateWebsiteQueryKeys.companyAnnouncements(companyId),
        });
      }
      toast.success("Comunicado eliminado correctamente");
    },
    onError: () => {
      toast.error("No se pudo eliminar el comunicado");
    },
  });

  const handleDeleteItem = useCallback(
    (index: number) => {
      const item = items[index];
      if (item.comunicadoId) {
        deleteMutation.mutate(item.comunicadoId);
      } else {
        onChange({ items: items.filter((_, i) => i !== index) });
      }
    },
    [items, onChange, deleteMutation],
  );

  return (
    <AnnouncementsList
      items={items}
      onItemChange={handleItemChange}
      onAddItem={handleAddItem}
      onDeleteItem={handleDeleteItem}
      onUpload={onUpload}
      onDelete={onDelete}
    />
  );
};
