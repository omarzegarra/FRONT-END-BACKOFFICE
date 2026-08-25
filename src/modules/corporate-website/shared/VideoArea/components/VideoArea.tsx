import { Box, Typography, IconButton, CircularProgress, Button } from "@mui/material";
import { CloudArrowUpIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Controller } from "react-hook-form";
import { ReactNode, useRef, useState, useEffect } from "react";
import { VideoAreaProps } from "../interfaces/VideoAreaProps";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { fetchFileAsObjectUrl } from "../../../services/files.service";

const DEFAULT_EMPTY_TITLE = "Arrastra un video o haz clic para subir";
const DEFAULT_EMPTY_SUBTITLE = "MP4 · Máx. 50MB";

function isControlledProps(props: VideoAreaProps): props is VideoAreaProps & {
  value: string | null;
  onChange: (v: string | null) => void;
} {
  return "value" in props && "onChange" in props;
}

interface VideoAreaContentProps {
  value: string | null;
  onChange: (v: string | null) => void;
  emptyTitle: string;
  emptySubtitle: string;
  emptyIcon: ReactNode;
  uploadButtonLabel?: string;
  hasCustomSize: boolean;
  customWidth?: number | string;
  customHeight?: number | string;
  objectFit: "contain" | "cover";
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}

function VideoAreaContent({
  value,
  onChange,
  emptyTitle,
  emptySubtitle,
  emptyIcon,
  uploadButtonLabel,
  hasCustomSize,
  customWidth,
  customHeight,
  objectFit,
  fileInputRef,
  onUpload,
  onDelete,
}: VideoAreaContentProps) {
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    if (!value) {
      setLocalPreview(null);
    } else {
      fetchFileAsObjectUrl(value)
        .then((url) => {
          if (cancelled) { URL.revokeObjectURL(url); return; }
          objectUrl = url;
          setLocalPreview(url);
        })
        .catch(() => { if (!cancelled) setLocalPreview(value); });
    }

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [value]);

  const handleFile = async (file: File) => {
    if (!onUpload) return;
    setIsUploading(true);
    try {
      const url = await onUpload(file);
      if (url) onChange(url);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "video/mp4") {
      handleFile(file);
    }
  };

  const handleClear = () => setShowConfirm(true);

  const onConfirmClear = async () => {
    if (onDelete && value) {
      try {
        await onDelete(value);
      } catch {
        console.error("Error al eliminar el video");
      }
    }
    onChange(null);
    setShowConfirm(false);
  };

  const onCancelClear = () => setShowConfirm(false);

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    await handleFile(file);
    e.target.value = "";
  };

  return (
    <>
      <input
        type="file"
        accept="video/mp4"
        hidden
        ref={fileInputRef}
        onChange={handleInputChange}
      />
      {isUploading ? (
        <Box
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="relative border-2 border-dashed border-blue-500 rounded-lg flex flex-col items-center justify-center bg-slate-50"
          sx={
            hasCustomSize
              ? {
                  width: customWidth ?? "100%",
                  height: customHeight ?? 240,
                  minHeight: customHeight ?? 240,
                  borderColor: "#2563EB",
                  backgroundColor: "#F8FAFC",
                }
              : {
                  width: "100%",
                  height: 240,
                  borderColor: "#2563EB",
                  backgroundColor: "#F8FAFC",
                }
          }
        >
          <CircularProgress size={40} sx={{ color: "#2563EB", mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Subiendo video...
          </Typography>
        </Box>
      ) : value ? (
        <Box
          className="relative border-2 border-dashed rounded-lg overflow-hidden bg-black"
          sx={
            hasCustomSize
              ? {
                  width: customWidth ?? "100%",
                  height: customHeight ?? 240,
                  minHeight: customHeight ?? 240,
                  borderColor: "#2563EB",
                }
              : {
                  width: "100%",
                  borderColor: "#2563EB",
                }
          }
        >
          <Box className="absolute top-2 right-2 z-10 flex gap-2">
            <IconButton
              size="small"
              onClick={handleClear}
              className="!bg-red-500 !hover:bg-red-600 !text-white !p-1 !shadow-md !rounded-md"
            >
              <TrashIcon className="w-4 h-4" />
            </IconButton>
          </Box>
          {localPreview && (
            <Box
              component="video"
              src={localPreview}
              controls
              className="w-full h-full"
              sx={
                hasCustomSize
                  ? { width: "100%", height: "100%", objectFit }
                  : { maxHeight: 240, width: "100%", objectFit }
              }
            />
          )}
        </Box>
      ) : (
        <Box
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-colors cursor-pointer"
          sx={
            hasCustomSize
              ? {
                  width: customWidth ?? "100%",
                  height: customHeight ?? 240,
                  borderColor: "#2563EB",
                  backgroundColor: "#fff",
                  "&:hover": {
                    backgroundColor: "#F8FAFC",
                    borderColor: "#2563EB",
                  },
                }
              : {
                  width: "100%",
                  height: 240,
                  borderColor: "#2563EB",
                  backgroundColor: "#fff",
                  "&:hover": {
                    backgroundColor: "#F8FAFC",
                    borderColor: "#2563EB",
                  },
                }
          }
        >
          <Box className="p-3 rounded-full mb-3" sx={{ color: "#2563EB" }}>
            {emptyIcon}
          </Box>
          <Typography
            variant="body2"
            className="font-medium text-gray-900 text-center"
            sx={{ textAlign: "center" }}
          >
            {emptyTitle}
          </Typography>
          {emptySubtitle ? (
            <Typography
              variant="caption"
              className="text-gray-500 mt-0.5 text-center"
              sx={{ textAlign: "center" }}
            >
              {emptySubtitle}
            </Typography>
          ) : null}
          {uploadButtonLabel ? (
            <Button
              variant="outlined"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              sx={{
                mt: 2,
                textTransform: "none",
                fontWeight: 700,
                borderRadius: "8px",
                borderColor: "#2563EB",
                color: "#2563EB",
                "&:hover": { borderColor: "#1d4ed8", backgroundColor: "rgba(37, 99, 235, 0.04)" },
              }}
            >
              {uploadButtonLabel}
            </Button>
          ) : null}
        </Box>
      )}
      <CustomModalConfirmation
        open={showConfirm}
        onClose={onCancelClear}
        onConfirm={onConfirmClear}
        title="¿Eliminar video?"
        content="Estás a punto de eliminar este video. Esta acción no se puede deshacer."
        question="¿Deseas continuar con la eliminación?"
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />
    </>
  );
}

export const VideoArea = (props: VideoAreaProps) => {
  const {
    label,
    emptyTitle = DEFAULT_EMPTY_TITLE,
    emptySubtitle = DEFAULT_EMPTY_SUBTITLE,
    emptyIcon,
    uploadButtonLabel,
    width: customWidth,
    height: customHeight,
    objectFit = "contain",
  } = props;

  const hasCustomSize = customWidth !== undefined || customHeight !== undefined;
  const resolvedEmptyIcon =
    emptyIcon ?? <CloudArrowUpIcon className={hasCustomSize ? "w-8 h-8" : "w-6 h-6"} />;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const contentProps = {
    emptyTitle,
    emptySubtitle,
    emptyIcon: resolvedEmptyIcon,
    uploadButtonLabel,
    hasCustomSize,
    objectFit,
    customWidth,
    customHeight,
    fileInputRef,
    onUpload: props.onUpload,
    onDelete: props.onDelete,
  };

  return (
    <Box>
      {label ? (
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          {label}
        </Typography>
      ) : null}
      {isControlledProps(props) ? (
        <VideoAreaContent
          {...contentProps}
          value={props.value}
          onChange={props.onChange}
        />
      ) : (
        <Controller
          name={props.name}
          control={props.control!}
          render={({ field: { value, onChange } }) => (
            <VideoAreaContent
              {...contentProps}
              value={value ?? null}
              onChange={onChange}
            />
          )}
        />
      )}
    </Box>
  );
};
