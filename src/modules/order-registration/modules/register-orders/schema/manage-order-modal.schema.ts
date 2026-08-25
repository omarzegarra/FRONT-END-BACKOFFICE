import * as yup from "yup";
import dayjs from "dayjs";
import { formatDateFormYYYYMMDD } from "@global/utils/formatDate";

export const manageOrderModalSchema = yup.object().shape({
  orderType:    yup.string().required("El tipo de orden es requerido"),
  customer:     yup.string().required("El cliente es requerido"),
  orderMode:    yup.string().required("La modalidad de orden es requerida"),
  // En edición, este campo va siempre deshabilitado/precargado (ver ModalManageOrder.tsx) — el
  // usuario nunca puede completarlo a mano. Puede quedar vacío para siempre si el nemónico de la
  // orden ya no resuelve contra /ordenes/emisores (instrumento retirado del catálogo vigente tras
  // el cambio de fuente de datos de ese endpoint, BOLSF24→DMAVAL1 — bug encontrado en vivo
  // 2026-07-27, ver `issuerResolutionAttempted` en useModalManageOrder.ts). Por eso solo se exige
  // en creación (`$isEdit` viene del `context` de useForm) — en edición, no debe bloquear el
  // guardado de cambios en otros campos que no dependen del emisor.
  emitter:      yup.string().test(
    "emisor-requerido-en-creacion",
    "El emisor es requerido",
    function (value) {
      if (this.options.context?.isEdit) return true;
      return !!value;
    },
  ),
  // Espeja RegistrarOrdenValidator.validarCantidad (backend) — antes solo era "required", así que
  // un valor como "0" o "-5" pasaba el front y recién se rechazaba al llamar a /preconfirmar,
  // mostrando el error por toast en vez de como texto bajo el campo.
  quantity:     yup.string()
    .required("La cantidad es requerida")
    .test(
      "cantidad-valida",
      "La cantidad debe ser un entero mayor a 0",
      (value) => !!value && Number.isInteger(Number(value)) && Number(value) > 0,
    ),
  typePrice:    yup.string().required("El tipo de precio es requerido"),
  // "is" cubre tanto creación ("Precio fijo", ver PRICE_TYPE_OPTIONS) como edición ("2", ver
  // PRICE_TYPE_OPTIONS_EDIT) — con solo "Precio fijo" este campo nunca se validaba en edición.
  // El chequeo ">0" espeja RegistrarOrdenValidator.validarTipoPrecio (backend).
  fixedPrice:   yup.string().when("typePrice", {
    is: (value: string) => value === "Precio fijo" || value === "2",
    then:      (schema) => schema
      .required("El precio es requerido")
      .test(
        "precio-valido",
        "El precio debe ser mayor a 0",
        (value) => !!value && Number(value) > 0,
      ),
    otherwise: (schema) => schema.notRequired(),
  }),
  typeValidity: yup.string().required("El tipo de vigencia es requerido"),
  // "es-posterior-a-emision" (reunión PO, 2026-07-24): el mínimo ya no es "posterior a hoy" fijo —
  // al crear, la fecha de emisión es hoy (mismo resultado que antes); al editar una orden emitida
  // en un día anterior, el mínimo es esa fecha real +1, así que hoy puede ser válido siempre que no
  // sea el mismo día de emisión (para eso existe "Solo hoy"). El contexto (entryDate) lo pasa
  // useModalManageOrder.ts vía `context` de useForm — sin él (creación), se compara contra hoy.
  date:         yup.string().when("typeValidity", {
    is: "2",
    then:      (schema) => schema
      .required("La fecha de vencimiento es requerida")
      .test(
        "es-posterior-a-emision",
        "La fecha debe ser posterior a la fecha de emisión de la orden",
        function (value) {
          const entryDate = this.options.context?.entryDate as string | undefined;
          const minDate = entryDate ? dayjs(formatDateFormYYYYMMDD(entryDate)) : dayjs();
          return !!value && dayjs(value).isAfter(minDate, "day");
        },
      ),
    otherwise: (schema) => schema.notRequired(),
  }),
  // Rediseño de vigencia (reunión PO, 2026-07-22): "Días" pasa a ser un campo de conveniencia
  // 100% del frontend, sincronizado bidireccionalmente con "Fecha" (ver useModalManageOrder.ts) —
  // ya no viaja al backend, así que esto ya no espeja ninguna regla de validación del backend,
  // solo un sanity-check de UI. Válido junto con "Fecha exacta" (código '2'), igual que "Fecha".
  quantityDays: yup.string().when("typeValidity", {
    is: "2",
    then:      (schema) => schema
      .required("Los días de vigencia son requeridos")
      .test(
        "dias-validos",
        "La cantidad de días debe ser un entero mayor o igual a 1",
        (value) => !!value && Number.isInteger(Number(value)) && Number(value) >= 1,
      ),
    otherwise: (schema) => schema.notRequired(),
  }),
  market:      yup.string().optional(),
  broker:      yup.string().optional(),
  observation: yup.string().optional(),
  orderNumber: yup.string().optional(),
});

export type ManageOrderModalSchema = yup.InferType<typeof manageOrderModalSchema>;
