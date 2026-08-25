import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import dayjs from "dayjs";
import {
  massRegistrationSchema,
  MassRegistrationSchema,
} from "../../../schema/mass-registration-modal.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { preconfirmarMasivo, registrarMasivo } from "../../../services/register-order.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { IPreconfirmarMasivoItem } from "../../../interfaces/register-orders.interface";
import { useRegisterOrders } from "../../../provider/RegisterOrdersProvider";
import { useQueryParamsOrdersStore } from "../../../store/useQueryParamsOrdersStore";
import { BROKER_TO_MARKET_V1 } from "../../../adapter/format-order-list-v1";
import { formatDateDDMMYYYY } from "@global/utils/formatDate";

// HU-6 Registro Masivo (PYMS-1716) — 3 pasos según Figma/Jira (CA-01/CA-02/CA-05/CA-08):
// 1. "select"  — mientras no hay archivo adjunto, se muestra el recuadro "Arrastra o sube tus
//    archivos"; "Cargar" es un trigger más para abrir el explorador (además de click/drag sobre
//    el recuadro, ver BoxDropzoneController). Apenas queda un archivo adjunto (por cualquiera de
//    las 2 vías), el recuadro desaparece (BoxDropzoneController ya renderiza solo la fila con el
//    archivo) y el botón pasa a ser "Validar" (llama a preconfirmarMasivo, preview sin persistir).
// 2. "errors" (CA-02, Figma "Upload file-3") — si CUALQUIER fila viene con exitoso=false (falló
//    la primera capa: campo obligatorio, catálogo inválido, formato, etc.), se bloquea el avance
//    a la tabla de preview por completo — no se muestra ninguna fila, solo el bloque de errores
//    "El archivo contiene N errores" con el detalle por fila, y el botón pasa a "Subir de nuevo".
//    Antes de este fix, estas filas fallidas se mezclaban en la tabla de preview con el mismo
//    check verde que las válidas (ValidacionCell solo miraba tieneAdvertencias, no exitoso) — el
//    operador recién se enteraba del error al confirmar el lote completo.
// 3. "preview" — solo se alcanza si el 100% de las filas tiene exitoso=true. Tabla de resultados
//    (válida / con observación, vía tieneAdvertencias); "Confirmar carga" llama a registrarMasivo.
// CA-09: "Cancelar" cierra sin registrar nada, en cualquiera de los pasos.
type MassRegistrationStep = "select" | "errors" | "preview";

export interface ICampoErrorMasivo {
  fila: number;
  campo: string;
  detalle: string;
}

// mensaje real del backend: "<campo>: <detalle>" (ej. "brokerId: brokerId debe ser un código...").
// Sin ":" (no debería pasar hoy, pero por si cambia el formato) se muestra el mensaje completo.
const parseMensajeError = (mensaje: string): { campo: string; detalle: string } => {
  const separatorIndex = mensaje.indexOf(":");
  if (separatorIndex === -1) return { campo: "", detalle: mensaje };
  return {
    campo: mensaje.slice(0, separatorIndex).trim(),
    detalle: mensaje.slice(separatorIndex + 1).trim(),
  };
};

export const useModalMassRegistration = (onClose: () => void) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  // El backend exige `transmisionActiva` en el multipart de /masivo(/preconfirmar) — el toggle
  // global de la pantalla, mismo criterio que el resto del módulo (no hay un control propio
  // dentro de este modal, confirmado contra el Figma de Registro Masivo).
  const { isTransmissionActive } = useRegisterOrders();
  // Mismo mecanismo de fila optimista que "Nueva orden" individual (useModalManageOrder.ts) —
  // ver comentario completo en handleConfirm más abajo sobre por qué hacía falta acá también.
  const updateOrderFromSSE = useQueryParamsOrdersStore((state) => state.updateOrderFromSSE);

  const [step, setStep] = useState<MassRegistrationStep>("select");
  const [previewItems, setPreviewItems] = useState<IPreconfirmarMasivoItem[]>([]);
  const [fieldErrors, setFieldErrors] = useState<ICampoErrorMasivo[]>([]);

  const formMassRegistration = useForm<MassRegistrationSchema>({
    mode: "onChange",
    resolver: yupResolver(massRegistrationSchema),
  });

  const { control, reset } = formMassRegistration;
  const file = useWatch({ control, name: "files" }) as File | undefined;

  const resetState = () => {
    setStep("select");
    setPreviewItems([]);
    setFieldErrors([]);
    reset();
  };

  const handleCancel = () => {
    resetState();
    onClose();
  };

  // "Subir de nuevo" (CA-02, Figma "Upload file-3") — vuelve al paso de carga con el archivo
  // limpio, para que el operador adjunte una versión corregida. A diferencia de handleCancel, no
  // cierra el modal.
  const handleUploadAgain = () => {
    setStep("select");
    setPreviewItems([]);
    setFieldErrors([]);
    reset();
  };

  const { mutateAsync: validar, isPending: isValidating } = useMutation({
    mutationFn: (archivo: File) => {
      setLoader(true);
      return preconfirmarMasivo(archivo, isTransmissionActive);
    },
    onSuccess: (data) => {
      const items = data.data ?? [];
      const errores = items
        .filter((item) => !item.exitoso)
        .map((item) => ({ fila: item.fila, ...parseMensajeError(item.mensaje) }));
      // CA-02: cualquier fila con error de campo bloquea el avance completo — no se muestra la
      // tabla de preview hasta que el archivo llegue sin errores de primera capa.
      if (errores.length > 0) {
        setFieldErrors(errores);
        setStep("errors");
        return;
      }
      setPreviewItems(items);
      setStep("preview");
    },
    onError: (error: any) => {
      // Error de archivo/sistema (ej. formato .xlsx corrupto, límite de filas) — no es un error
      // por fila, no aplica el bloque CA-02. Se informa con el mensaje real de la excepción.
      toast.error(error.message);
    },
    onSettled: () => setLoader(false),
  });

  const { mutateAsync: confirmar, isPending: isConfirming } = useMutation({
    mutationFn: (archivo: File) => {
      setLoader(true);
      return registrarMasivo(archivo, isTransmissionActive);
    },
    onSuccess: (data) => {
      // El HTTP-level status siempre es SUCCESS aunque hayan filas fallidas dentro del lote — un
      // toast.success liso con fallidos>0 se lee como "todo bien" cuando no lo fue.
      if ((data.data?.fallidos ?? 0) > 0) {
        toast.warning(data.message);
      } else {
        toast.success(data.message);
      }
      // Fila optimista por cada orden confirmada (mismo patrón que "Nueva orden" individual,
      // useModalManageOrder.ts) — sin esto, las órdenes recién creadas por Registro Masivo no
      // aparecían en la grilla hasta el próximo refresh real (SSE o filtro manual), y algunas se
      // "perdían" de vista mientras quedaban "En proceso" del lado del backend. El CONFIRM del
      // lote (RegistroMasivoItemDto) no trae los datos de la orden en sí (tipoOrden/cantidad/
      // precio/broker) — se cruzan por `fila` contra `previewItems`, ya cargado por el paso
      // anterior (PRECONFIRMAR) sobre el mismo archivo.
      (data.data?.resultados ?? [])
        .filter((resultado) => resultado.exitoso && resultado.numeroOrden)
        .forEach((resultado) => {
          const previewItem = previewItems.find((item) => item.fila === resultado.fila);
          if (!previewItem) return;
          const market = BROKER_TO_MARKET_V1[previewItem.broker.toUpperCase()] ?? "";
          const now = dayjs();
          updateOrderFromSSE({
            type: "",
            orderNumber: resultado.numeroOrden as string,
            orderType: "",
            securityCode: previewItem.emisor,
            clientCode: previewItem.codigoCliente,
            clientName: "",
            bursary: "",
            transactionCurrency: "",
            quantityTitles: String(previewItem.cantidad),
            market,
            unitPrice: previewItem.precio != null ? String(previewItem.precio) : "",
            entryDate: formatDateDDMMYYYY(now.format("YYYY-MM-DD")),
            entryTime: now.format("HH:mm"),
            time: now.format("HH:mm"),
            // No disponible en la respuesta del lote (a diferencia del alta individual, que sí
            // tiene fechaVencimiento en el propio request) — se deja vacío, se completa solo con
            // el próximo refetch real.
            expirationDate: "",
            expirationTime: "",
            marketType: previewItem.broker,
            status: resultado.estado ?? "",
            csec11: "",
            flagh: "",
            orderEntryOfficer: "",
            ctia11: "",
            orderStatus: resultado.estado ?? "",
            tord11: "",
            flagr11: "",
            crep11: "",
            cmanc11: "",
            mord11: "",
            tip11: "",
            idStatus: "",
            observation: "",
            reason: "",
            reasonDescription: "",
            user: "",
            operation: previewItem.tipoOrden === "V" ? "Venta" : "Compra",
            executedQuantity: "0",
            averagePrice: "0.00",
            isOptimistic: true,
          });
        });
      // Sin invalidateQueries acá a propósito, mismo criterio que "Nueva orden" individual: las
      // filas optimistas de arriba ya dejan las órdenes visibles al instante, y forzar un
      // refetch completo ahora duplicaría lo que el propio SSE (bandeja_refresh) va a disparar
      // cuando cada orden se confirme/rechace de verdad.
      resetState();
      onClose();
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
    onSettled: () => setLoader(false),
  });

  const handleValidate = async () => {
    if (!file) return;
    await validar(file);
  };

  const handleConfirm = async () => {
    if (!file) return;
    await confirmar(file);
  };

  const filasValidas = previewItems.filter((item) => !item.tieneAdvertencias).length;
  const filasConObservacion = previewItems.filter((item) => item.tieneAdvertencias).length;

  return {
    formMassRegistration,
    step,
    file,
    handleValidate,
    handleConfirm,
    handleCancel,
    handleUploadAgain,
    isValidating,
    isConfirming,
    previewItems,
    filasValidas,
    filasConObservacion,
    fieldErrors,
  };
};
