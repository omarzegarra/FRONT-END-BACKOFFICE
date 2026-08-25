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
import { getFileNameFromUrl } from "../../../services/files.service";

function toStr(value: string | null | undefined): string {
  return value != null ? String(value).trim() : "";
}

function toFilePath(value: string | null | undefined): string | null {
  const s = toStr(value);
  if (!s) return null;
  if (s.startsWith("/files/")) return s;
  const fileName = getFileNameFromUrl(s);
  return fileName ? `/files/${fileName}` : null;
}

function isEmptyItem(item: TransparencyDocumentItem): boolean {
  return (
    !toStr(item.documentName) &&
    !toStr(item.documentUrl) &&
    !toStr(item.fileName)
  );
}

function mapItemToDocument(
  item: TransparencyDocumentItem,
  index: number,
): ApiTransparencyDocument {
  const type = item.type ?? (toStr(item.documentUrl) ? "link" : "file");
  const isFile = type === "file";
  return {
    documentId: item.documentId ?? 0,
    title: toStr(item.documentName),
    type,
    url: isFile ? null : toStr(item.documentUrl) || null,
    filePath: isFile ? (toFilePath(item.fileName) ?? null) : null,
    sortOrder: index + 1,
    isVisible: item.isVisible ?? true,
  };
}

function mapCategoryToApi(
  cat: TransparencyCategory,
  catIndex: number,
): ApiTransparencyCategory {
  const validItems = (cat.items ?? []).filter((item) => !isEmptyItem(item));
  return {
    categoryId: cat.categoryId ?? 0,
    categoryName: toStr(cat.title),
    sortOrder: catIndex + 1,
    isVisible: cat.visible ?? true,
    documents: validItems.map((item, i) => mapItemToDocument(item, i)),
  };
}

export function mapSectionToTransparencyRequest(
  section: BusinessProfileTransparencySection,
): ApiTransparencyData {
  return {
    categories: (section.categories ?? []).map((cat, i) =>
      mapCategoryToApi(cat, i),
    ),
  };
}
