import * as yup from "yup";

const transparencyDocumentSchema = yup
  .object({
    isVisible: yup.boolean().required(),
    documentName: yup
      .string()
      .trim()
      .required("El nombre del documento es obligatorio"),
    documentUrl: yup.string().nullable().default(""),
    fileName: yup.string().nullable().default(""),
  })
  .test(
    "link-or-file-exclusive",
    "Cada documento debe tener un archivo o un enlace (solo uno de ellos)",
    (value) => {
      if (!value) return false;
      const url = (value.documentUrl ?? "").trim();
      const file = (value.fileName ?? "").trim();
      const hasUrl = url.length > 0;
      const hasFile = file.length > 0;
      return (hasUrl || hasFile) && !(hasUrl && hasFile);
    },
  );

const transparencyCategorySchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("El nombre de la categoría es obligatorio"),
  visible: yup.boolean().required(),
  items: yup
    .array()
    .of(transparencyDocumentSchema)
    .min(1, "Cada categoría debe tener al menos un documento"),
});

export const businessTransparencySchema = yup.object({
  categories: yup
    .array()
    .of(transparencyCategorySchema)
    .min(1, "Debe registrar al menos una categoría de transparencia"),
});

