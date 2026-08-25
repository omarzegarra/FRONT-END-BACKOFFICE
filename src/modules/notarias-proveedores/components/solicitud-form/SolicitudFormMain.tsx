"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  FormControlLabel,
  IconButton,
  CircularProgress,
  Dialog,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import { TrashIcon, DocumentDownloadIcon, AddSquareIcon } from "@global/icons";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomAutocompleteStandalone } from "@ui/Atoms/CustomAutocompleteStandalone/CustomAutocompleteStandalone";
import {
  useSolicitudForm,
  TIPO_SERVICIO_DERECHO_REGISTRAL,
  IDetalleItem,
} from "modules/notarias-proveedores/hooks/useSolicitudForm";
import { AgregarDocumentosModal } from "./AgregarDocumentosModal";

interface SolicitudFormMainProps {
  onClose?: () => void;
}

export const SolicitudFormMain = ({ onClose }: SolicitudFormMainProps = {}) => {
  const f = useSolicitudForm({ onClose });
  const { setLoader } = useLoaderStore();

  useEffect(() => {
    setLoader(f.isSaving);
  }, [f.isSaving, setLoader]);

  const [correoInput, setCorreoInput] = useState("");
  const [correoError, setCorreoError] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [openDocModal, setOpenDocModal] = useState(false);

  if (f.loadingSolicitud) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <CircularProgress />
      </div>
    );
  }

  const handleAddCorreo = () => {
    const err = f.addCorreo(correoInput);
    if (err) {
      setCorreoError(err);
    } else {
      setCorreoInput("");
      setCorreoError("");
    }
  };

  const handleCancel = () => {
    if (onClose) onClose();
    else f.router.back();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1_048_576) return `${(bytes / 1_048_576).toFixed(1)}MB`;
    if (bytes >= 1_024) return `${(bytes / 1_024).toFixed(0)}KB`;
    return `${bytes}B`;
  };

  const formatFileDate = (ms: number) => {
    const d = new Date(ms);
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  };

  return (
    <div className="w-full p-4 md:p-6">
      <div className="bg-white rounded-[16px] p-6 flex flex-col gap-6">

        {/* Título */}
        <div className="flex flex-col gap-2">
          <h1 className="text-[18px] font-semibold text-[#14205B] leading-[24px] tracking-[-0.6px]">
            {f.isEditing ? `Editar solicitud #${f.idSolicitud}` : "Nueva solicitud"}
          </h1>
          <p className="text-[16px] text-[#14205B] leading-[24px] tracking-[-0.2px]">
            Completa los datos para registrar una nueva solicitud
          </p>
        </div>

        {/* Selects: Empresa / Proveedor / Cliente */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <CustomSelectStandalone
              label="Empresa"
              width="100%"
              value={f.empresaId}
              onChange={(v) => f.setEmpresaId(String(v ?? ""))}
              options={f.empresaOptions}
              disabled={f.isEditing}
            />
            {f.errors.empresaId && (
              <p className="text-red-500 text-xs mt-1">{f.errors.empresaId}</p>
            )}
          </div>

          <div>
            <CustomSelectStandalone
              label="Proveedor"
              width="100%"
              value={f.proveedorId}
              onChange={(v) => f.setProveedorId(String(v ?? ""))}
              options={f.proveedores.map((p: any) => ({
                value: String(p.id),
                label: p.razonSocial ?? p.label ?? "",
              }))}
              isLoading={f.loadingProveedores}
              disabled={!f.empresaId || f.isEditing}
            />
            {f.errors.proveedorId && (
              <p className="text-red-500 text-xs mt-1">{f.errors.proveedorId}</p>
            )}
          </div>

          <div>
            <CustomAutocompleteStandalone
              label="Cliente"
              width="100%"
              value={f.clienteFacturaId}
              onChange={(v) => f.setClienteFacturaId(String(v ?? ""))}
              options={f.clientes.map((c: any) => ({ value: String(c.id), label: c.razonSocial }))}
              isLoading={f.loadingClientes}
              disabled={!f.empresaId || f.otro}
              placeholder="Buscar cliente..."
            />
            {f.errors.clienteFacturaId && (
              <p className="text-red-500 text-xs mt-1">{f.errors.clienteFacturaId}</p>
            )}
          </div>
        </div>

        {/* Checkboxes: Otro / Cliente Pagará */}
        <div className="flex flex-wrap gap-6 items-center">
          <FormControlLabel
            control={
              <Checkbox
                checked={f.otro}
                onChange={(e) => f.setOtro(e.target.checked)}
                size="small"
                sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
              />
            }
            label={
              <span className="text-sm text-[#374151]">Otro (cliente no registrado)</span>
            }
          />
          {f.isCorfid && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={f.clientePagaraChecked}
                  onChange={(e) => f.setClientePagaraChecked(e.target.checked)}
                  disabled={!f.clienteFacturaId || Number(f.clienteFacturaId) === 66 || f.otro}
                  size="small"
                  sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
                />
              }
              label={<span className="text-sm text-[#374151]">Cliente Pagará</span>}
            />
          )}
        </div>

        {/* Condicional: select de quién pagará (Corfid) */}
        {f.isCorfid && f.clientePagaraChecked && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <CustomSelectStandalone
                label="¿Cliente Pagará?"
                width="100%"
                value={f.codigoClientePaga}
                onChange={(v) => f.setCodigoClientePaga(String(v ?? ""))}
                options={f.clientesPagara.map((c: any) => ({
                  value: c.codigoCliente,
                  label: `(${c.tipoCliente === 1 ? "Fideicomisario" : "Fideicomitente"}) ${c.nombreCliente}`,
                }))}
                isLoading={f.loadingClientesPagara}
              />
              {f.errors.codigoClientePaga && (
                <p className="text-red-500 text-xs mt-1">{f.errors.codigoClientePaga}</p>
              )}
            </div>
          </div>
        )}

        {/* Condicional: RUC y Razón Social (cuando "Otro" está activo) */}
        {f.otro && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] text-[#14205B] leading-[16px]">RUC</label>
              <input
                className="border border-[#777EA0] rounded-[6px] px-3 h-[45px] text-sm text-[#3C4677] placeholder:text-[#777EA0] focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Ingrese RUC"
                value={f.ruc}
                inputMode="numeric"
                maxLength={11}
                onChange={(e) => f.setRuc(e.target.value.replace(/\D/g, "").slice(0, 11))}
              />
              {f.errors.ruc && <p className="text-red-500 text-xs mt-1">{f.errors.ruc}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] text-[#14205B] leading-[16px]">Razón Social</label>
              <input
                className="border border-[#777EA0] rounded-[6px] px-3 h-[45px] text-sm text-[#3C4677] placeholder:text-[#777EA0] focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Ingrese razón social"
                value={f.razonsocial}
                onChange={(e) => f.setRazonsocial(e.target.value)}
              />
              {f.errors.razonsocial && (
                <p className="text-red-500 text-xs mt-1">{f.errors.razonsocial}</p>
              )}
            </div>
          </div>
        )}

        {/* Correos adicionales (solo Corfid) */}
        {f.isCorfid && (
          <div className="border border-[#E9E9E9] rounded-[10px] p-4 flex flex-col gap-4">
            <h2 className="text-[16px] font-semibold text-[#14205B]">
              Correos adicionales (máx. {f.maxCorreos})
            </h2>
            <div className="flex gap-3 items-start">
              <div className="flex-1">
                <TextField
                  fullWidth
                  size="small"
                  label="Correo"
                  value={correoInput}
                  onChange={(e) => {
                    setCorreoInput(e.target.value);
                    setCorreoError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCorreo();
                    }
                  }}
                  error={Boolean(correoError)}
                  helperText={correoError || `${f.correos.length}/${f.maxCorreos} correos`}
                  disabled={f.correos.length >= f.maxCorreos}
                />
              </div>
              <Button
                variant="contained"
                onClick={handleAddCorreo}
                disabled={f.correos.length >= f.maxCorreos}
                sx={{ height: 40 }}
              >
                Agregar
              </Button>
            </div>
            {f.correos.length > 0 && (
              <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #E7E9EB" }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#EBF7FF" }}>
                      <TableCell sx={{ fontWeight: "500", fontSize: "0.75rem", color: "#0A3D8D" }}>
                        #
                      </TableCell>
                      <TableCell sx={{ fontWeight: "500", fontSize: "0.75rem", color: "#0A3D8D" }}>
                        Correo
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "500", fontSize: "0.75rem", color: "#0A3D8D" }}
                      >
                        Acción
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {f.correos.map((correo, i) => (
                      <TableRow key={i}>
                        <TableCell sx={{ fontSize: "0.8rem" }}>{i + 1}</TableCell>
                        <TableCell sx={{ fontSize: "0.8rem" }}>{correo}</TableCell>
                        <TableCell align="center">
                          <IconButton size="small" onClick={() => f.removeCorreo(i)}>
                            <TrashIcon className="w-4 h-4 text-red-600" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </div>
        )}

        {/* Agregar tipo de servicio */}
        <div className="border border-[#E9E9E9] rounded-[10px] p-4 flex flex-col gap-4">
          <h2 className="text-[16px] font-semibold text-[#14205B]">Agregar tipo de servicio</h2>

          {f.detalle.length > 0 && (
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ border: "1px solid #E7E9EB", borderRadius: "8px" }}
            >
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#EBF7FF" }}>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                    >
                      Cantidad
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                    >
                      Código Tipo de Servicio
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                    >
                      Tipo Servicio
                    </TableCell>
                    {f.isCorfid && (
                      <>
                        <TableCell
                          align="center"
                          sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                        >
                          Partida Registral
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                        >
                          Oficina Registral
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                        >
                          Tipo Registro
                        </TableCell>
                      </>
                    )}
                    <TableCell
                      sx={{ borderBottom: "1px solid #B2D0FF", width: "48px" }}
                    />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {f.detalle.map((row) => (
                    <TableRow
                      key={row.id}
                      sx={{
                        "&:last-child td": { border: 0 },
                        "&:hover": { backgroundColor: "#F8FBFF" },
                        "& td": { borderBottom: "1px solid #E7E9EB" },
                      }}
                    >
                      <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {row.cantidad}
                      </TableCell>
                      <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {row.tipoServId}
                      </TableCell>
                      <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {row.tipoServIdDesc}
                      </TableCell>
                      {f.isCorfid && (
                        <>
                          <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                            {row.partidaRegistral ?? ""}
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                            {row.oficinaRegistral ?? ""}
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>
                            {row.registroTipoDesc ?? ""}
                          </TableCell>
                        </>
                      )}
                      <TableCell align="center">
                        <IconButton size="small" onClick={() => f.removeDetalle(row.id)}>
                          <TrashIcon className="w-4 h-4 text-red-600" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <button
            type="button"
            onClick={() => setOpenDialog(true)}
            className="border border-dashed border-[#1164E7] rounded-[10px] py-4 px-6 w-full flex items-center justify-center gap-2 text-[#1164E7] text-[16px] font-medium hover:bg-[#EBF7FF] transition-colors"
          >
            <AddSquareIcon sx={{ fontSize: 20, color: "#1164E7" }} />
            Agregar tipo de servicio
          </button>
          {f.errors.detalle && (
            <p className="text-red-500 text-xs">{f.errors.detalle}</p>
          )}
        </div>

        {/* Documentos adjuntos */}
        <div className="border border-[#E9E9E9] rounded-[10px] p-4 flex flex-col gap-4">
          <h2 className="text-[16px] font-semibold text-[#14205B]">Documentos adjuntos</h2>

          {(f.uploadedFiles.length > 0 || f.pendingFiles.length > 0) && (
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ border: "1px solid #E7E9EB", borderRadius: "8px" }}
            >
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#EBF7FF" }}>
                    <TableCell
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF" }}
                    >
                      Nombre de archivo
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF", width: "140px" }}
                    >
                      Tamaño de archivo
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF", width: "120px" }}
                    >
                      Fecha
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "0.75rem", fontWeight: "500", color: "#0A3D8D", borderBottom: "1px solid #B2D0FF", width: "90px" }}
                    >
                      Acción
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {f.uploadedFiles.map((file, i) => (
                    <TableRow
                      key={`up-${i}`}
                      sx={{
                        "&:last-child td": { border: 0 },
                        "&:hover": { backgroundColor: "#F8FBFF" },
                        "& td": { borderBottom: "1px solid #E7E9EB" },
                      }}
                    >
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {file.name}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>—</TableCell>
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>—</TableCell>
                      <TableCell align="center">
                        <div className="flex items-center justify-center gap-1">
                          <IconButton
                            size="small"
                            onClick={() => f.handleDownloadFile(file.name)}
                            title="Descargar"
                          >
                            <DocumentDownloadIcon sx={{ fontSize: 18, color: "#1164E7" }} />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => f.handleRemoveUploadedFile(i)}
                            title="Eliminar"
                          >
                            <TrashIcon sx={{ fontSize: 18, color: "#EC0000" }} />
                          </IconButton>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {f.pendingFiles.map((file, i) => (
                    <TableRow
                      key={`pending-${i}`}
                      sx={{
                        "&:last-child td": { border: 0 },
                        "&:hover": { backgroundColor: "#F8FBFF" },
                        "& td": { borderBottom: "1px solid #E7E9EB" },
                      }}
                    >
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {file.name}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {formatFileSize(file.size)}
                      </TableCell>
                      <TableCell sx={{ fontSize: "0.8rem", color: "#374151" }}>
                        {formatFileDate(file.lastModified)}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={() => f.handleRemovePendingFile(i)}
                          title="Eliminar"
                        >
                          <TrashIcon sx={{ fontSize: 18, color: "#EC0000" }} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <button
            type="button"
            onClick={() => setOpenDocModal(true)}
            className="border border-dashed border-[#1164E7] rounded-[10px] py-4 px-6 w-full flex items-center justify-center gap-2 text-[#1164E7] text-[16px] font-medium hover:bg-[#EBF7FF] transition-colors"
          >
            <AddSquareIcon sx={{ fontSize: 20, color: "#1164E7" }} />
            Agregar documentos
          </button>
          {f.errors.documentos && (
            <p className="text-red-500 text-xs">{f.errors.documentos}</p>
          )}

          <AgregarDocumentosModal
            open={openDocModal}
            onClose={() => setOpenDocModal(false)}
            onCargar={(files) => {
              const dt = new DataTransfer();
              files.forEach((file) => dt.items.add(file));
              f.handleFileAdd(dt.files);
            }}
          />
        </div>

        {/* Notas */}
        <div className="flex flex-col gap-1">
          <label className="text-[12px] text-[#14205B] leading-[16px]">Notas (Opcional)</label>
          <textarea
            rows={4}
            maxLength={3950}
            value={f.notas}
            onChange={(e) => f.setNotas(e.target.value)}
            placeholder="Digite notas"
            className="border border-[#777EA0] rounded-[6px] px-3 py-2 text-sm text-[#3C4677] placeholder:text-[#777EA0] focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
          />
        </div>

        {/* Botones */}
        <div className="flex items-center justify-center gap-6 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="border border-[#1164E7] text-[#1164E7] rounded-[10px] h-[58px] w-[250px] text-[20px] font-medium hover:bg-[#EBF7FF] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => { f.handleSubmit(correoInput.trim() || undefined); if (correoInput.trim()) setCorreoInput(""); }}
            disabled={f.isSaving}
            className="bg-[#1164E7] text-white rounded-[10px] h-[58px] w-[250px] text-[20px] font-medium disabled:opacity-60 hover:bg-[#0A3D8D] transition-colors flex items-center justify-center gap-2"
          >
            {f.isSaving && <CircularProgress size={18} sx={{ color: "white" }} />}
            {f.isEditing ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </div>

      <AddDetalleDialog
        open={openDialog}
        isCorfid={f.isCorfid}
        tipoServicios={f.tipoServicios}
        tiposRegistro={f.tiposRegistro}
        onClose={() => setOpenDialog(false)}
        onAdd={(item: IDetalleItem) => {
          f.addDetalle(item);
          setOpenDialog(false);
        }}
      />
    </div>
  );
};

interface AddDetalleDialogProps {
  open: boolean;
  isCorfid: boolean;
  tipoServicios: any[];
  tiposRegistro: any[];
  onClose: () => void;
  onAdd: (item: IDetalleItem) => void;
}

const AddDetalleDialog = ({
  open,
  isCorfid,
  tipoServicios,
  tiposRegistro,
  onClose,
  onAdd,
}: AddDetalleDialogProps) => {
  const [tipoServicio, setTipoServicio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [aplicaDerechoRegistral, setAplicaDerechoRegistral] = useState(false);
  const [partidaRegistral, setPartidaRegistral] = useState("");
  const [oficinaRegistral, setOficinaRegistral] = useState("");
  const [registroTipo, setRegistroTipo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const reset = () => {
    setTipoServicio("");
    setCantidad("");
    setAplicaDerechoRegistral(false);
    setPartidaRegistral("");
    setOficinaRegistral("");
    setRegistroTipo("");
    setErrors({});
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const mostrarDerechoRegistral =
    isCorfid && Number(tipoServicio) === TIPO_SERVICIO_DERECHO_REGISTRAL;

  const handleAdd = () => {
    const e: Record<string, string> = {};
    if (!tipoServicio) e.tipoServicio = "Seleccione un tipo de servicio";
    if (!cantidad || isNaN(Number(cantidad))) e.cantidad = "Cantidad inválida";
    if (mostrarDerechoRegistral && aplicaDerechoRegistral) {
      if (!partidaRegistral || Number(partidaRegistral) <= 0)
        e.partidaRegistral = "Debe ser mayor a 0";
    }
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    const seleccionado = tipoServicios.find((t: any) => String(t.id) === tipoServicio);
    const item: IDetalleItem = {
      id: -1,
      tipoServId: tipoServicio,
      tipoServIdDesc: seleccionado?.nombre ?? "",
      cantidad,
      estado: "1",
      ...(mostrarDerechoRegistral && aplicaDerechoRegistral
        ? {
            partidaRegistral: Number(partidaRegistral) || null,
            oficinaRegistral,
            registroTipoId: Number(registroTipo) || null,
            registroTipoDesc:
              tiposRegistro.find((o: any) => String(o.codigo) === registroTipo)?.descripcion ?? "",
          }
        : {}),
    };
    onAdd(item);
    reset();
  };

  const canAdd = Boolean(tipoServicio) && Boolean(cantidad) && !isNaN(Number(cantidad));

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: { sx: { borderRadius: "16px", p: 0, overflow: "hidden" } },
      }}
    >
      <div className="flex flex-col gap-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-semibold text-[#14205B] leading-[28px] tracking-[-0.6px]">
            Agregar tipo de servicio
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="flex items-center justify-center size-[28px] rounded-full border border-[#14205B] text-[#14205B] hover:bg-gray-100 transition-colors text-base font-medium leading-none"
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>

        {/* Campos principales */}
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
            <CustomSelectStandalone
              label="Tipo de servicio"
              width="100%"
              value={tipoServicio}
              onChange={(v) => {
                setTipoServicio(String(v ?? ""));
                setAplicaDerechoRegistral(false);
                setPartidaRegistral("");
                setOficinaRegistral("");
                setRegistroTipo("");
              }}
              options={tipoServicios.map((t: any) => ({ value: String(t.id), label: t.nombre }))}
            />
            {errors.tipoServicio && (
              <p className="text-red-500 text-xs mt-1">{errors.tipoServicio}</p>
            )}
          </div>

          <div className="flex flex-col flex-1 min-w-[200px]">
            <div className="relative">
              <Typography component="label" variant="primaryLabel">
                Cantidad
              </Typography>
              <TextField
                type="text"
                inputMode="numeric"
                placeholder="Digite cantidad"
                value={cantidad}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setCantidad(val);
                }}
                error={Boolean(errors.cantidad)}
                sx={{
                  height: "50px",
                  width: "100%",
                  "& .MuiInputBase-input": {
                    paddingTop: "18px",
                    paddingBottom: "4px",
                    paddingLeft: "15px",
                    fontSize: "14px",
                    fontWeight: "400",
                  },
                  "& .MuiOutlinedInput-root": {
                    height: "100%",
                    borderRadius: "10px",
                    "& fieldset": { borderColor: "blue.400" },
                    "&:hover fieldset": { borderColor: "blue.200" },
                    "&.Mui-focused fieldset": {
                      border: "1px solid",
                      borderColor: "blue.200",
                    },
                  },
                }}
              />
            </div>
            {errors.cantidad && (
              <p className="text-red-500 text-xs mt-1">{errors.cantidad}</p>
            )}
          </div>
        </div>

        {/* Campos condicionales Corfid: derecho registral */}
        {mostrarDerechoRegistral && (
          <div className="flex flex-col gap-4">
            <FormControlLabel
              control={
                <Checkbox
                  checked={aplicaDerechoRegistral}
                  onChange={(e) => setAplicaDerechoRegistral(e.target.checked)}
                  size="small"
                  sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
                />
              }
              label={
                <span className="text-sm text-[#374151]">¿Aplica derecho registral?</span>
              }
            />

            {aplicaDerechoRegistral && (
              <div className="flex flex-wrap gap-4">
                <div className="flex flex-col flex-1 min-w-[160px]">
                  <div className="relative">
                    <Typography component="label" variant="primaryLabel">
                      Partida Registral
                    </Typography>
                    <TextField
                      type="number"
                      placeholder="0"
                      value={partidaRegistral}
                      onChange={(e) => setPartidaRegistral(e.target.value)}
                      error={Boolean(errors.partidaRegistral)}
                      sx={{
                        height: "50px",
                        width: "100%",
                        "& .MuiInputBase-input": {
                          paddingTop: "18px",
                          paddingBottom: "4px",
                          paddingLeft: "15px",
                          fontSize: "14px",
                          fontWeight: "400",
                        },
                        "& .MuiOutlinedInput-root": {
                          height: "100%",
                          borderRadius: "10px",
                          "& fieldset": { borderColor: "blue.400" },
                          "&:hover fieldset": { borderColor: "blue.200" },
                          "&.Mui-focused fieldset": {
                            border: "1px solid",
                            borderColor: "blue.200",
                          },
                        },
                      }}
                    />
                  </div>
                  {errors.partidaRegistral && (
                    <p className="text-red-500 text-xs mt-1">{errors.partidaRegistral}</p>
                  )}
                </div>
                <div className="flex flex-col flex-1 min-w-[160px]">
                  <div className="relative">
                    <Typography component="label" variant="primaryLabel">
                      Oficina Registral
                    </Typography>
                    <TextField
                      placeholder="Digite oficina"
                      value={oficinaRegistral}
                      onChange={(e) => setOficinaRegistral(e.target.value)}
                      sx={{
                        height: "50px",
                        width: "100%",
                        "& .MuiInputBase-input": {
                          paddingTop: "18px",
                          paddingBottom: "4px",
                          paddingLeft: "15px",
                          fontSize: "14px",
                          fontWeight: "400",
                        },
                        "& .MuiOutlinedInput-root": {
                          height: "100%",
                          borderRadius: "10px",
                          "& fieldset": { borderColor: "blue.400" },
                          "&:hover fieldset": { borderColor: "blue.200" },
                          "&.Mui-focused fieldset": {
                            border: "1px solid",
                            borderColor: "blue.200",
                          },
                        },
                      }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                  <CustomSelectStandalone
                    label="Tipo de Registro"
                    width="100%"
                    value={registroTipo}
                    onChange={(v) => setRegistroTipo(String(v ?? ""))}
                    options={tiposRegistro.map((o: any) => ({
                      value: String(o.codigo),
                      label: o.descripcion,
                    }))}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Botones */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 border border-[#1164E7] text-[#1164E7] rounded-[10px] h-[58px] text-[20px] font-medium hover:bg-[#EBF7FF] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 rounded-[10px] h-[58px] text-[20px] font-medium transition-colors ${
              canAdd
                ? "bg-[#1164E7] text-white hover:bg-[#0A3D8D]"
                : "bg-[#9FB1CE] text-[#D1DDF1] cursor-not-allowed"
            }`}
          >
            Agregar
          </button>
        </div>
      </div>
    </Dialog>
  );
};
