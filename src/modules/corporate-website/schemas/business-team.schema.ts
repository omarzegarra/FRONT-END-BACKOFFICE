import * as yup from "yup";

const teamMemberSchema = yup.object({
  isVisible: yup.boolean().required(),
  name: yup
    .string()
    .trim()
    .required("El nombre del miembro es obligatorio"),
  position: yup
    .string()
    .trim()
    .required("El cargo del miembro es obligatorio"),
  photo: yup
    .mixed()
    .nullable()
    .required("La foto del miembro es obligatoria"),
  pdfFileName: yup.string().trim().optional(),
});

export const businessTeamSchema = yup.object({
  teamVisible: yup.boolean().required(),
  title: yup
    .string()
    .trim()
    .required("El título de la sección Equipo es obligatorio"),
  description: yup
    .string()
    .trim()
    .required("La descripción de la sección Equipo es obligatoria"),
  directoryVisible: yup.boolean().required(),
  executivesVisible: yup.boolean().required(),
  members: yup
    .array()
    .of(teamMemberSchema)
    .min(1, "Debe registrar al menos un miembro en el Directorio"),
  executives: yup
    .array()
    .of(teamMemberSchema)
    .min(1, "Debe registrar al menos un ejecutivo"),
});
