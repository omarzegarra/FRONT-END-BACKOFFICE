import { getFileUrl } from "modules/corporate-website/services/files.service";
import type { BackendSegmentDocumentItem } from "../types/product-api.types";
import type { DocumentInfo } from "../components/shared/SharedDocumentsTable/SharedDocumentsTable";
import type { AttachedDocument } from "../interfaces/Documents";

const SECTION_LABELS: Record<string, string> = {
  SECCION_1: "Sección 1",
  SECCION_2: "Sección 2",
  SECCION_3: "Sección 3",
  SECCION_4: "Sección 4",
};

function formatSectionLabel(seccion: string): string {
  return SECTION_LABELS[seccion] ?? seccion;
}

export function mapSegmentDocumentsToDocumentInfoList(
  documentos: BackendSegmentDocumentItem[],
): DocumentInfo[] {
  return documentos.map((doc) => ({
    nombreSeccion: formatSectionLabel(doc.nombreSeccion),
    code: doc.codigo,
    name: doc.nombreDocumento,
  }));
}

export function mapSegmentDocumentsToAttached(
  documentos: BackendSegmentDocumentItem[],
): Record<string, AttachedDocument> {
  const result: Record<string, AttachedDocument> = {};

  documentos.forEach((doc) => {
    const hasFile = doc.archivo && doc.archivo.trim() !== "";
    const hasLink = doc.enlace && doc.enlace.trim() !== "";

    if (hasFile || hasLink) {
      result[doc.codigo] = {
        file: hasFile ? getFileUrl(doc.archivo!) : null,
        link: hasLink ? doc.enlace : "",
      };
    }
  });

  return result;
}
