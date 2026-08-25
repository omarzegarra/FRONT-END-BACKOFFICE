import type {
  ApiTransparencyData,
  ApiTransparencyCategory,
  ApiTransparencyDocument,
} from "../types/transparency-api.types";
import type {
  BusinessProfileTransparencySection,
  TransparencyCategory,
  TransparencyDocumentItem,
} from "../interfaces/BusinessProfile";
import {
  getFileUrl,
  getFileNameFromUrl,
} from "../../../services/files.service";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function mapDocumentToItem(
  doc: ApiTransparencyDocument,
): TransparencyDocumentItem {
  const isFile = doc.type === "file";
  const filePath = toStr(doc.filePath);
  const url = toStr(doc.url);
  return {
    isVisible: doc.isVisible ?? true,
    documentName: toStr(doc.title),
    documentUrl: isFile ? "" : url,
    fileName:
      isFile && filePath ? getFileUrl(getFileNameFromUrl(filePath)) : "",
    documentId: doc.documentId,
    type: doc.type,
  };
}

function mapCategoryToUi(cat: ApiTransparencyCategory): TransparencyCategory {
  const docs = (cat.documents ?? []).slice();
  docs.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  return {
    title: toStr(cat.categoryName),
    visible: cat.isVisible ?? true,
    items: docs.map(mapDocumentToItem),
    categoryId: cat.categoryId,
  };
}

export function mapTransparencyResponseToSection(
  data: ApiTransparencyData | null | undefined,
): BusinessProfileTransparencySection {
  if (!data?.categories?.length) {
    return { categories: [] };
  }
  const categories = (data.categories ?? []).slice();
  categories.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  return {
    categories: categories.map(mapCategoryToUi),
  };
}
