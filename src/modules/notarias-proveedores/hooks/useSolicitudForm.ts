import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getSolicitud,
  insertSolicitud,
  updateSolicitud,
  uploadAdjuntoSolicitud,
  downloadAdjuntoSolicitud,
  deleteAdjuntoSolicitud,
  getProveedores,
  getClientesNuevaSolicitud,
  getClientesByFideicomiso,
  getTiposRegistro,
} from "../services/solicitud.service";
import { getAllTipoServicio } from "../services/tipo-servicio.service";
import { useGetEmpresasQuery } from "./useGetEmpresasQuery";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { toast } from "react-toastify";

export const CORFID_EMPRESA_ID = "66";
export const TIPO_SERVICIO_DERECHO_REGISTRAL = 6;
const MAX_CORREOS = 10;

export interface IDetalleItem {
  id: number;
  tipoServId: string;
  tipoServIdDesc: string;
  cantidad: string;
  estado: string;
  partidaRegistral?: number | null;
  oficinaRegistral?: string;
  registroTipoId?: number | null;
  registroTipoDesc?: string;
}

interface DialogDetalleData {
  tipoServicio: string;
  cantidad: string;
  aplicaDerechoRegistral: boolean;
  partidaRegistral: string;
  oficinaRegistral: string;
  registroTipo: string;
}

const initialDialogData: DialogDetalleData = {
  tipoServicio: "",
  cantidad: "",
  aplicaDerechoRegistral: false,
  partidaRegistral: "",
  oficinaRegistral: "",
  registroTipo: "",
};

const isEmpty = (v: any) => v == null || v === "";

export const useSolicitudForm = (options: { onClose?: () => void } = {}) => {
  const { onClose } = options;
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const queryClient = useQueryClient();
  const userCode = useAuthStore((s) => s.code);

  const [empresaId, setEmpresaId] = useState<string>("");
  const [proveedorId, setProveedorId] = useState<string>("");
  const [clienteFacturaId, setClienteFacturaId] = useState<string>("");
  const [otro, setOtro] = useState(false);
  const [ruc, setRuc] = useState("");
  const [razonsocial, setRazonsocial] = useState("");
  const [notas, setNotas] = useState("");

  const [clientePagaraChecked, setClientePagaraChecked] = useState(false);
  const [codigoClientePaga, setCodigoClientePaga] = useState("");

  const [correos, setCorreos] = useState<string[]>([]);

  const [detalle, setDetalle] = useState<IDetalleItem[]>([]);

  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; id?: number; url?: string }[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (key: string) =>
    setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });

  const isCorfid = empresaId === CORFID_EMPRESA_ID;

  const { data: empresas = [] } = useGetEmpresasQuery();

  const { data: tipoServicios = [] } = useQuery({
    queryKey: ["notarias-tipo-servicios"],
    queryFn: async () => {
      const res = await getAllTipoServicio();
      return res.data ?? [];
    },
  });

  const { data: proveedores = [], isFetching: loadingProveedores } = useQuery({
    queryKey: ["notarias-proveedores", { empresaId }],
    queryFn: async () => {
      const res = await getProveedores({ empresaId: Number(empresaId) });
      return res.data ?? [];
    },
    enabled: Boolean(empresaId),
  });

  const { data: clientes = [], isFetching: loadingClientes } = useQuery({
    queryKey: ["notarias-clientes-nueva-sol", { empresaId }],
    queryFn: async () => {
      const res = await getClientesNuevaSolicitud({ empresaId: Number(empresaId) });
      return res.data ?? [];
    },
    enabled: Boolean(empresaId),
  });

  const { data: clientesPagara = [], isFetching: loadingClientesPagara } = useQuery({
    queryKey: ["notarias-clientes-fideicomiso", { clienteFacturaId }],
    queryFn: async () => {
      const res = await getClientesByFideicomiso(clienteFacturaId);
      return res?.data ?? [];
    },
    enabled: isCorfid && clientePagaraChecked && Boolean(clienteFacturaId),
  });

  const { data: tiposRegistro = [] } = useQuery({
    queryKey: ["notarias-tipos-registro"],
    queryFn: async () => {
      const res = await getTiposRegistro();
      return res?.data ?? [];
    },
    enabled: isCorfid,
  });

  const { data: solicitudData, isFetching: loadingSolicitud } = useQuery({
    queryKey: ["notarias-solicitud-detail", idParam],
    queryFn: async () => {
      const res = await getSolicitud({ id: Number(idParam) });
      return res.data;
    },
    enabled: Boolean(idParam),
  });

  useEffect(() => {
    if (!solicitudData) return;
    const s: any = solicitudData;
    setEmpresaId(String(s.empresaId ?? ""));
    setProveedorId(String(s.proveedorId ?? ""));
    // "otro" es true cuando el RUC/razonsocial fueron ingresados manualmente
    // (no derivados de clienteFacturaId vía SEGEMP). Se detecta comparando
    // razonsocial almacenada contra clienteFacturaIdDesc: si difieren, fue "otro".
    const isOtro =
      Boolean(s.ruc) &&
      (s.razonsocial?.trim() ?? "") !== (s.clienteFacturaIdDesc?.trim() ?? "");
    setOtro(isOtro);
    setClienteFacturaId(isOtro ? "" : String(s.clienteFacturaId ?? ""));
    setRuc(isOtro ? (s.ruc ?? "") : "");
    setRazonsocial(isOtro ? (s.razonsocial ?? "") : "");
    setNotas(s.notas ?? "");
    setClientePagaraChecked(s.pagaCliente === "1" || s.pagaCliente === 1);
    setCodigoClientePaga(s.codigoCliente ?? "");
    if (s.correosAdicionales) {
      setCorreos(String(s.correosAdicionales).split(",").map((c: string) => c.trim()).filter(Boolean));
    }
    setDetalle(
      (s.listaSolicitudDetalle ?? []).map((d: any, i: number) => ({
        id: d.id ?? -i,
        tipoServId: String(d.tipoServId ?? d.tipoServicioId ?? ""),
        tipoServIdDesc: d.tipoServIdDesc ?? d.tipoServicioDesc ?? "",
        cantidad: String(d.cantidad ?? ""),
        estado: d.estado ?? "1",
        partidaRegistral: d.partidaRegistral ?? null,
        oficinaRegistral: d.oficinaRegistral ?? "",
        registroTipoId: d.registroTipoId ?? null,
        registroTipoDesc: d.registroTipoDesc ?? d.registroTipo ?? "",
      }))
    );
    if (s.documentos?.length) {
      setUploadedFiles(s.documentos.map((d: any) => ({ name: d.name, id: d.id, url: d.url })));
    }
  }, [solicitudData]);

  const handleChangeEmpresa = (value: string) => {
    setEmpresaId(value);
    if (value) clearError("empresaId");
    setProveedorId("");
    setClienteFacturaId("");
    setClientePagaraChecked(false);
    setCodigoClientePaga("");
    if (value !== CORFID_EMPRESA_ID) {
      setCorreos([]);
    }
  };

  const handleSetEmpresaId = (value: string) => {
    setEmpresaId(value);
    if (value) clearError("empresaId");
  };

  const handleSetProveedorId = (value: string) => {
    setProveedorId(value);
    if (value) clearError("proveedorId");
  };

  const handleSetRuc = (value: string) => {
    setRuc(value);
    if (value) clearError("ruc");
  };

  const handleSetRazonsocial = (value: string) => {
    setRazonsocial(value);
    if (value) clearError("razonsocial");
  };

  const handleSetCodigoClientePaga = (value: string) => {
    setCodigoClientePaga(value);
    if (value) clearError("codigoClientePaga");
  };

  const handleChangeCliente = (value: string) => {
    setClienteFacturaId(value);
    if (value) clearError("clienteFacturaId");
    setClientePagaraChecked(false);
    setCodigoClientePaga("");
  };

  const handleToggleOtro = (checked: boolean) => {
    setOtro(checked);
    if (checked) {
      setClienteFacturaId("");
      setClientePagaraChecked(false);
      setCodigoClientePaga("");
    } else {
      setRuc("");
      setRazonsocial("");
    }
  };

  const handleToggleClientePagara = (checked: boolean) => {
    setClientePagaraChecked(checked);
    if (!checked) setCodigoClientePaga("");
  };

  const addCorreo = (email: string): string | null => {
    const value = email.trim();
    if (!value) return null;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Correo inválido";
    if (correos.length >= MAX_CORREOS) return `Máximo ${MAX_CORREOS} correos permitidos`;
    if (correos.includes(value)) return "Este correo ya fue agregado";
    setCorreos((prev) => [...prev, value]);
    return null;
  };

  const removeCorreo = (index: number) => {
    setCorreos((prev) => prev.filter((_, i) => i !== index));
  };

  const addDetalle = (item: IDetalleItem) => {
    setDetalle((prev) => [...prev, { ...item, id: -prev.length - 1 }]);
    clearError("detalle");
  };

  const removeDetalle = (id: number) => {
    setDetalle((prev) => prev.filter((d) => d.id !== id));
  };

  const handleFileAdd = (files: FileList | null) => {
    if (!files) return;
    setPendingFiles((prev) => [...prev, ...Array.from(files)]);
    clearError("documentos");
  };

  const handleRemovePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveUploadedFile = async (index: number) => {
    const fileToDelete = uploadedFiles[index];
    if (idParam && fileToDelete?.id) {
      try {
        await deleteAdjuntoSolicitud({ id: fileToDelete.id, idSol: Number(idParam) });
      } catch (e) {
        toast.error("Error al eliminar adjunto");
        return;
      }
    }
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDownloadFile = async (name: string) => {
    try {
      const res = await downloadAdjuntoSolicitud(name);
      const url = window.URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Error al descargar archivo");
    }
  };

  const uploadPendingFiles = async () => {
    const uploaded: { name: string; url?: string }[] = [];
    for (const file of pendingFiles) {
      const res = await uploadAdjuntoSolicitud(file);
      uploaded.push({ name: res.data.name, url: res.data.url });
    }
    return uploaded;
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (isEmpty(empresaId)) e.empresaId = "Seleccione una empresa";
    if (isEmpty(proveedorId)) e.proveedorId = "Seleccione un proveedor";
    if (!otro && isEmpty(clienteFacturaId)) e.clienteFacturaId = "Seleccione un cliente";
    if (otro && !isCorfid && isEmpty(ruc)) e.ruc = "RUC requerido";
    else if (otro && !isCorfid && ruc.length !== 11) e.ruc = "El RUC debe tener 11 dígitos";
    if (otro && isEmpty(razonsocial)) e.razonsocial = "Razón social requerida";
    if (detalle.length === 0) e.detalle = "Debe agregar al menos un tipo de servicio";
    if (uploadedFiles.length === 0 && pendingFiles.length === 0)
      e.documentos = "Debe cargar al menos un documento";
    if (isCorfid && clientePagaraChecked && isEmpty(codigoClientePaga))
      e.codigoClientePaga = "Seleccione quién pagará";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const saveMutation = useMutation({
    mutationFn: async (extraCorreo?: string) => {
      const newFiles = await uploadPendingFiles();
      const allFiles = [...uploadedFiles.map((f) => ({ name: f.name, url: f.url })), ...newFiles];

      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      const fechaHoy = `${yyyy}-${mm}-${dd}`;

      const payload: any = {
        ...(idParam ? { id: Number(idParam) } : {}),
        empresaId: empresaId,
        proveedorId: proveedorId,
        fecha: fechaHoy,
        clienteFacturaId: otro ? "" : clienteFacturaId,
        otro: otro ? "1" : "0",
        ruc: otro ? ruc : "",
        razonsocial: otro ? razonsocial : "",
        notas,
        pagaCliente: isCorfid && clientePagaraChecked ? "1" : "0",
        codigoClientePaga: isCorfid && clientePagaraChecked ? codigoClientePaga : "",
        correosAdicionales: isCorfid ? [...correos, ...(extraCorreo?.trim() ? [extraCorreo.trim()] : [])].join(",") : "",
        listaSolicitudDetalle: detalle.map((d) => ({
          id: d.id < 0 ? null : d.id,
          tipoServId: d.tipoServId,
          tipoServIdDesc: d.tipoServIdDesc,
          cantidad: d.cantidad,
          estado: d.estado || "1",
          usuCrea: userCode,
          usuModi: userCode,
          ...(d.partidaRegistral != null && { partidaRegistral: d.partidaRegistral }),
          ...(d.oficinaRegistral && { oficinaRegistral: d.oficinaRegistral }),
          ...(d.registroTipoId != null && { registroTipoId: d.registroTipoId }),
          ...(d.registroTipoDesc && { registroTipoDesc: d.registroTipoDesc }),
        })),
        documentos: allFiles,
        estado: "1",
        nroSolicitud: "0",
        usuCrea: userCode,
        usuModi: userCode,
      };

      return idParam ? updateSolicitud(payload) : insertSolicitud(payload);
    },
    onSuccess: () => {
      toast.success(idParam ? "Solicitud actualizada correctamente" : "Solicitud creada correctamente");
      queryClient.invalidateQueries({ queryKey: ["notarias-solicitudes-list"] });
      queryClient.invalidateQueries({ queryKey: ["notarias-solicitudes-dashboard"] });
      if (onClose) onClose();
      else router.push("/intranet/notarias/lista-soliciudes");
    },
    onError: () => {
      toast.error("Ocurrió un error al guardar la solicitud");
    },
  });

  const handleSubmit = (extraCorreo?: string) => {
    if (!validate()) {
      toast.warn("Complete los campos obligatorios");
      return;
    }
    saveMutation.mutate(extraCorreo);
  };

  const dialogState = useState<DialogDetalleData>(initialDialogData);
  const [dialogData, setDialogData] = dialogState;
  const resetDialog = () => setDialogData(initialDialogData);

  const empresaOptions = useMemo(
    () => empresas.map((e: any) => ({ value: String(e.id), label: e.label })),
    [empresas]
  );

  return {
    // base form
    empresaId,
    proveedorId,
    clienteFacturaId,
    otro,
    ruc,
    razonsocial,
    notas,
    setEmpresaId: handleChangeEmpresa,
    setProveedorId: handleSetProveedorId,
    setClienteFacturaId: handleChangeCliente,
    setOtro: handleToggleOtro,
    setRuc: handleSetRuc,
    setRazonsocial: handleSetRazonsocial,
    setNotas,
    // CORFID extras
    isCorfid,
    clientePagaraChecked,
    setClientePagaraChecked: handleToggleClientePagara,
    codigoClientePaga,
    setCodigoClientePaga: handleSetCodigoClientePaga,
    clientesPagara,
    loadingClientesPagara,
    correos,
    addCorreo,
    removeCorreo,
    maxCorreos: MAX_CORREOS,
    // catalogs
    empresas,
    empresaOptions,
    proveedores,
    clientes,
    tipoServicios,
    tiposRegistro,
    loadingProveedores,
    loadingClientes,
    // detalle
    detalle,
    addDetalle,
    removeDetalle,
    // dialog
    dialogData,
    setDialogData,
    resetDialog,
    // archivos
    pendingFiles,
    uploadedFiles,
    handleFileAdd,
    handleRemovePendingFile,
    handleRemoveUploadedFile,
    handleDownloadFile,
    // estado
    errors,
    isSaving: saveMutation.isPending,
    isEditing: Boolean(idParam),
    idSolicitud: idParam,
    loadingSolicitud,
    handleSubmit,
    onClose,
    router,
  };
};
