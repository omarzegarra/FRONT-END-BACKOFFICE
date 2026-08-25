import { useFileUpload } from "modules/corporate-website/shared/hooks";

export function useTeamFileUploads(companyId: number) {
  const { onUpload, onDelete } = useFileUpload({
    prefix: companyId > 0 ? `company-team-${companyId}-photo` : "company-team-photo",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  const { onUpload: onPdfUpload, onDelete: onPdfDelete } = useFileUpload({
    prefix: companyId > 0 ? `company-team-${companyId}-pdf` : "company-team-pdf",
    successMessage: "Archivo PDF subido correctamente al servidor",
    deleteSuccessMessage: "Archivo PDF eliminado correctamente del servidor",
  });

  return { onUpload, onDelete, onPdfUpload, onPdfDelete };
}
