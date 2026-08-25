import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getSolicitud,
  confirmarSolicitudPago,
  uploadAdjuntoPago,
  downloadAdjuntoPago,
} from "../services/solicitud.service";
import { toast } from "react-toastify";

export const useSolicitudPago = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const queryClient = useQueryClient();

  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; id?: string; url?: string }[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");
  const [previewOpen, setPreviewOpen] = useState(false);

  const { data: solicitud, isFetching: loading } = useQuery({
    queryKey: ["notarias-solicitud-pago", idParam],
    queryFn: async () => {
      const res = await getSolicitud({ id: Number(idParam) });
      if (res.data?.pagos) {
        setUploadedFiles(
          res.data.pagos
            .filter((p) => p.name != null)
            .map((p) => ({ name: p.name, id: p.id, url: p.url }))
        );
      }
      return res.data;
    },
    enabled: Boolean(idParam),
  });

  const confirmarMutation = useMutation({
    mutationFn: async () => {
      const newUploaded: { name: string; id?: string; url?: string }[] = [];
      for (const file of pendingFiles) {
        const res = await uploadAdjuntoPago(file);
        newUploaded.push({ name: res.data.name, id: res.data.id, url: res.data.url });
      }
      const allFiles = [...uploadedFiles, ...newUploaded];
      return confirmarSolicitudPago({
        id: Number(idParam),
        pagos: allFiles,
        usuMod: "SYSTEM",
      });
    },
    onSuccess: () => {
      toast.success("Solicitud confirmada correctamente");
      queryClient.invalidateQueries({ queryKey: ["notarias-solicitudes-list"] });
      router.push("/intranet/notarias/lista-soliciudes");
    },
    onError: () => {
      toast.error("Error al confirmar la solicitud");
    },
  });

  const handleFileAdd = (files: FileList | null) => {
    if (!files) return;
    setPendingFiles((prev) => [...prev, ...Array.from(files)]);
  };

  const handleRemovePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveUploadedFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDownload = async (name: string) => {
    const res = await downloadAdjuntoPago(name);
    const url = window.URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  const handlePreview = async (name: string) => {
    const res = await downloadAdjuntoPago(name);
    const rawBlob: Blob = res?.data ?? res;
    const ext = name.split(".").pop()?.toLowerCase();
    const mimeMap: Record<string, string> = {
      pdf: "application/pdf",
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      webp: "image/webp",
    };
    const mime = mimeMap[ext ?? ""] || rawBlob.type || "application/octet-stream";
    const blob = rawBlob.type === mime ? rawBlob : new Blob([rawBlob], { type: mime });
    const url = window.URL.createObjectURL(blob);
    setPreviewName(name);
    setPreviewUrl(url);
    setPreviewOpen(true);
  };

  const closePreview = () => {
    setPreviewOpen(false);
    if (previewUrl) window.URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  return {
    solicitud,
    loading,
    idParam,
    uploadedFiles,
    pendingFiles,
    previewUrl,
    previewName,
    previewOpen,
    handleFileAdd,
    handleRemovePendingFile,
    handleRemoveUploadedFile,
    handleDownload,
    handlePreview,
    closePreview,
    handleConfirmar: confirmarMutation.mutate,
    isConfirming: confirmarMutation.isPending,
    router,
  };
};
