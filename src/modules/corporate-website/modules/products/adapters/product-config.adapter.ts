import type {
  BackendProductConfigSeccion,
  BackendProductConfigDocumento,
} from "../types/product-api.types";
import type { ConfigurationSectionData } from "../components/shared/ConfigurationSection/interfaces/ConfigurationSectionData";

export interface DocumentItem {
  id: string;
  name: string;
  code: string;
  status: "active" | "inactive";
}

export const productConfigAdapter = (
  backendSecciones: BackendProductConfigSeccion[],
): {
  sections: ConfigurationSectionData[];
  documentsMap: Record<string, DocumentItem[]>;
} => {
  const sections: ConfigurationSectionData[] = [];
  const documentsMap: Record<string, DocumentItem[]> = {};

  backendSecciones.forEach((seccion) => {
    const sectionId = String(seccion.id);
    sections.push({
      id: sectionId,
      code: seccion.codigoSeccion,
      section: seccion.nombreSeccion,
      documentCount: seccion.cantidadDocumento,
      status: seccion.estado,
      description: seccion.descripcion,
      fondoId: seccion.idFondo ?? null,
      fondoNombre: seccion.nombreFondo ?? null,
    });

    documentsMap[sectionId] = seccion.documentos
      .map((doc): DocumentItem => ({
        id: String(doc.id),
        name: doc.nombreDocumento,
        code: doc.codigo,
        status: doc.estado ? "active" : "inactive",
      }))
      .sort((a, b) => Number(a.id) - Number(b.id));
  });

  sections.sort((a, b) => Number(a.id) - Number(b.id));

  return {
    sections,
    documentsMap,
  };
};
