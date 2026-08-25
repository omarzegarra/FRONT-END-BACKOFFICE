import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  getComprobantePago,
  actualizarEstadoComprobantePago,
  actualizarEstadoLegalComprobantePago,
  actualizarIdEntornoComprobantePago,
  rechazarComprobantePago,
  uploadAdjuntoSolicitudRechazo,
} from "../services/solicitud.service";

export type EstadoCompleto = 1 | 2 | 5 | null;

export const useAprobacionDetail = (idSolicitud: number | null, onClose: () => void) => {
  const queryClient = useQueryClient();
  const userCode = useAuthStore((s) => s.code);
  const { setLoader } = useLoaderStore();

  const [selectedEntorno, setSelectedEntorno] = useState<number | string>("");
  const [openRechazoDialog, setOpenRechazoDialog] = useState(false);

  const { data: comprobante, isFetching } = useQuery({
    queryKey: ["notarias-comprobante-pago", idSolicitud],
    queryFn: async () => {
      const res = await getComprobantePago(idSolicitud as number);
      const d = res.data;
      if (d?.idEntorno) setSelectedEntorno(d.idEntorno);
      else if (d?.entornos?.length === 1) setSelectedEntorno(d.entornos[0].id);
      return d;
    },
    enabled: idSolicitud !== null,
  });

  const estadoCompleto: EstadoCompleto = useMemo(() => {
    if (!comprobante) return null;
    const estadoNum = Number(comprobante.estado);
    const pagos = comprobante.pagosRegistrales ?? [];
    if (
      estadoNum === 5 ||
      estadoNum === 3 ||
      estadoNum === 4 ||
      Number(comprobante.estadoSolicitud) >= 3 ||
      (pagos.length > 0 && pagos.every((p) => Number(p.estado) === 5))
    ) return 5;
    if (estadoNum === 1 || (pagos.length > 0 && pagos.every((p) => Number(p.estado) === 1))) return 1;
    if (estadoNum === 2 || (pagos.length > 0 && pagos.every((p) => Number(p.estado) === 2))) return 2;
    return 5;
  }, [comprobante]);

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["notarias-solicitudes-list"] });
    queryClient.invalidateQueries({ queryKey: ["notarias-comprobante-pago", idSolicitud] });
  };

  const aprobarMutation = useMutation({
    mutationFn: () => actualizarEstadoComprobantePago({
      idSolicitud: idSolicitud as number,
      estado: 2,
      usuModi: String(userCode || "SYSTEM"),
    }),
    onMutate: () => setLoader(true),
    onSuccess: (rs: any) => {
      setLoader(false);
      if (rs?.data < 1) {
        toast.error("Error al aprobar la solicitud");
        return;
      }
      toast.success("Solicitud aprobada exitosamente");
      invalidate();
      onClose();
    },
    onError: () => { setLoader(false); toast.error("Error al aprobar la solicitud"); },
  });

  const aprobarLegalMutation = useMutation({
    mutationFn: () => actualizarEstadoLegalComprobantePago({
      idSolicitud: idSolicitud as number,
      estado: 2,
      usuModi: String(userCode || "SYSTEM"),
    }),
    onMutate: () => setLoader(true),
    onSuccess: (rs: any) => {
      setLoader(false);
      if (rs?.data < 1) {
        toast.error("Error al aprobar legalmente");
        return;
      }
      toast.success("Aprobación legal exitosa");
      invalidate();
      onClose();
    },
    onError: () => { setLoader(false); toast.error("Error al aprobar legalmente"); },
  });

  const aprobarAdminMutation = useMutation({
    mutationFn: () => actualizarIdEntornoComprobantePago(idSolicitud as number, {
      idEntorno: selectedEntorno,
      estado: 2,
      usuModi: String(userCode || "SYSTEM"),
      empresaId: comprobante?.empresaId ?? null,
    }),
    onMutate: () => setLoader(true),
    onSuccess: (rs: any) => {
      setLoader(false);
      if (rs?.statusCode && rs.statusCode >= 400) {
        toast.error(rs.message || "Error al aprobar");
        return;
      }
      if (rs?.data < 1) {
        toast.error("Ha ocurrido un problema");
        return;
      }
      toast.success("Aprobación administrativa exitosa");
      invalidate();
      onClose();
    },
    onError: () => { setLoader(false); toast.error("Error al aprobar administrativamente"); },
  });

  const rechazarMutation = useMutation({
    mutationFn: async (params: { comentario: string; files: File[] }) => {
      const documentos: { name: string }[] = [];
      for (const file of params.files) {
        const upRes = await uploadAdjuntoSolicitudRechazo(file);
        if (upRes?.data?.name) documentos.push({ name: upRes.data.name });
      }
      return rechazarComprobantePago(idSolicitud as number, {
        comentario: params.comentario,
        usuModi: String(userCode || "SYSTEM"),
        documentos,
      });
    },
    onMutate: () => setLoader(true),
    onSuccess: (rs: any) => {
      setLoader(false);
      if (rs?.data < 1) {
        toast.error("Error al rechazar la solicitud");
        return;
      }
      toast.success("Solicitud rechazada exitosamente");
      setOpenRechazoDialog(false);
      invalidate();
      onClose();
    },
    onError: () => { setLoader(false); toast.error("Error al rechazar la solicitud"); },
  });

  return {
    comprobante,
    isFetching,
    estadoCompleto,
    selectedEntorno,
    setSelectedEntorno,
    openRechazoDialog,
    setOpenRechazoDialog,
    handleAprobar: aprobarMutation.mutate,
    handleAprobarLegal: aprobarLegalMutation.mutate,
    handleAprobarAdmin: aprobarAdminMutation.mutate,
    handleRechazar: rechazarMutation.mutate,
    isAprobando: aprobarMutation.isPending || aprobarLegalMutation.isPending || aprobarAdminMutation.isPending,
    isRechazando: rechazarMutation.isPending,
  };
};
