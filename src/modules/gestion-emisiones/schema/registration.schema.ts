import * as yup from "yup";

const DIAS_POR_PERIODO: Record<string, number> = {
  mensual: 30,
  trimestral: 90,
  semestral: 180,
  anual: 360,
};

export const createRegistrationSchema = (isEdit?: boolean) =>
  yup.object({
    tipoMoneda: yup.string().required("La moneda es obligatoria"),
    emisor: yup.string().required("El emisor es obligatorio"),
    tipoInstrumento: yup
      .string()
      .required("El tipo de instrumento es obligatorio"),
    cantidadValores: yup
      .number()
      .typeError("Debe ser un número")
      .required("La cantidad es obligatoria")
      .moreThan(0, "La cantidad debe ser mayor a 0"),
    valorNominal: yup
      .number()
      .typeError("Debe ser un número")
      .required("El valor nominal es obligatorio")
      .moreThan(0, "El valor nominal debe ser mayor a 0"),
    totalEmision: yup
      .number()
      .typeError("Debe ser un número")
      .required("El total de emisión es obligatorio")
      .moreThan(0, "El total de emisión debe ser mayor a 0"),
    tipoTasa: yup.string().required("El tipo de tasa es obligatorio"),
    porcentajeTasa: yup
      .number()
      .typeError("Debe ser un número")
      .required("El porcentaje es obligatorio")
      .moreThan(0, "El porcentaje debe ser mayor a 0"),
    precioColocacion: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue === null ? undefined : value,
      )
      .typeError("Debe ser un número")
      .when(["tipoInstrumento", "sistemaAmortizacion"], {
        is: (tipoInstrumento, sistemaAmortizacion) =>
          (tipoInstrumento === "D" || tipoInstrumento === "Q") &&
          sistemaAmortizacion !== "coril",
        then: (schema) =>
          schema.moreThan(0, "El precio de colocación debe ser mayor a 0"),
        otherwise: (schema) => schema.notRequired(),
      })
      .test(
        "menor-a-nominal",
        "El precio de colocación debe ser menor al total de emision",
        function (value) {
          const { tipoInstrumento, totalEmision, sistemaAmortizacion } =
            this.parent;
          if (sistemaAmortizacion === "coril") return true;
          if (tipoInstrumento !== "D" && tipoInstrumento !== "Q") return true;
          if (value === undefined || value === null) return true;
          const nominal = Number(totalEmision);
          if (isNaN(nominal) || nominal <= 0) return true;
          return Number(value) < nominal;
        },
      ),
    fechaEmision: yup
      .date()
      .typeError("Fecha inválida")
      .required("La fecha es obligatoria"),
    usaComisionAdministrativa: yup.boolean().default(true),
    tipoMonedaComision: yup.string().when("usaComisionAdministrativa", {
      is: true,
      then: (schema) => schema.required("La moneda de comisión es obligatoria"),
      otherwise: (schema) => schema.notRequired(),
    }),
    comisionAdministracion: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue == null ? undefined : value,
      )
      .typeError("Debe ser un número")
      .when("usaComisionAdministrativa", {
        is: true,
        then: (schema) =>
          schema
            .required("La comisión es obligatoria")
            .moreThan(0, "La comisión debe ser mayor a 0"),
        otherwise: (schema) => schema.notRequired(),
      }),
    sistemaAmortizacion: yup
      .string()
      .required("El sistema de amortización es obligatorio"),
    tipoFechaPago: yup
      .string()
      .when(["tipoInstrumento", "sistemaAmortizacion"], {
        is: (tipoInstrumento: string, sistemaAmortizacion: string) =>
          tipoInstrumento === "W" && sistemaAmortizacion !== "coril",
        then: (schema) =>
          schema.required("El tipo de fecha de pago es obligatorio"),
        otherwise: (schema) => schema.optional(),
      }),
    periodicidadPago: yup.string().when("sistemaAmortizacion", {
      is: (val: string) => val !== "coril",
      then: (schema) =>
        schema.required("La periodicidad de pago es obligatoria"),
      otherwise: (schema) => schema.notRequired(),
    }),
    cantidadPeriodos: yup
      .number()
      .typeError("Debe ser un número")
      .required("La cantidad de periodos es obligatoria")
      .moreThan(0, "Debe tener al menos 1 periodo")
      .test(
        "plazo-segun-instrumento",
        "Plazo inválido para el tipo de instrumento seleccionado",
        function (value) {
          const { tipoInstrumento, periodicidadPago, sistemaAmortizacion } =
            this.parent;
          if (value === undefined || value === null) return true;
          if (sistemaAmortizacion === "coril") return true;

          if (!periodicidadPago) {
            return true;
          }

          const diasPeriodo = DIAS_POR_PERIODO[periodicidadPago] ?? 30;
          const plazoDias = diasPeriodo * Number(value);

          if (tipoInstrumento === "W" && plazoDias <= 360) {
            return this.createError({
              message:
                "Para Bono Titulizado, el plazo total debe ser mayor a 1 año (360 días).",
            });
          }
          if (
            (tipoInstrumento === "Q" || tipoInstrumento === "D") &&
            plazoDias > 360
          ) {
            return this.createError({
              message:
                "Para ICP y Bono de Descuento, el plazo total debe ser menor o igual a 1 año (360 días).",
            });
          }
          return true;
        },
      ),
    periodoInicioInteres: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue == null ? undefined : value,
      )
      .when("cantidadPeriodos", {
        is: () => true,
        then: (schema) =>
          schema
            .typeError("Debe ser un número")
            .required("Indica desde qué cuota se calcula el interés")
            .min(1, "El interés debe iniciar desde la cuota 1")
            .test(
              "no-superar-cuotas",
              "No puede ser mayor que la cantidad de cuotas",
              function (value) {
                const cantidad = Number(this.parent.cantidadPeriodos);
                return !value || !cantidad || value <= cantidad;
              },
            ),
        otherwise: (schema) => schema.notRequired(),
      }),
    diaFijo: yup.string().when(["tipoFechaPago", "sistemaAmortizacion"], {
      is: (tipoFechaPago: string, sistemaAmortizacion: string) =>
        tipoFechaPago === "fijo" && sistemaAmortizacion !== "coril",
      then: (schema) => schema.required("El día fijo es obligatorio"),
      otherwise: (schema) => schema.optional(),
    }),
    serieEmisor: yup.string().when("nuevaSerieEmisor", {
      is: 0,
      then: (schema) => schema.required("Selecciona un número de serie"),
      otherwise: (schema) => schema.notRequired(),
    }),
    cronogramaCoril: yup
      .array()
      .nullable()
      .when("sistemaAmortizacion", {
        is: "coril",
        then: (schema) => {
          if (isEdit) {
            return schema.notRequired();
          }
          return schema
            .min(1, "Debes subir la plantilla CORIL con al menos una cuota")
            .required("Debes subir la plantilla CORIL");
        },
        otherwise: (schema) => schema.notRequired(),
      }),
  });
