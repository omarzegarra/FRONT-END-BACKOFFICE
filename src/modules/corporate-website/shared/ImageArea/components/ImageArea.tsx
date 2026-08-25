import { Box, Typography, IconButton, CircularProgress, Button } from "@mui/material";
import { PhotoIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Controller } from "react-hook-form";
import { ReactNode, useRef, useState, useEffect } from "react";
import { ImageAreaProps } from "../interfaces/ImageAreaProps";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { fetchFileAsObjectUrl } from "../../../services/files.service";

const DEFAULT_EMPTY_TITLE = "Arrastra o sube tu imagen";
const DEFAULT_EMPTY_SUBTITLE = "Aceptamos .gif, .jpg y .png";

function isControlledProps(props: ImageAreaProps): props is ImageAreaProps & {
  value: string | null;
  onChange: (v: string | null) => void;
} {
  return "value" in props && "onChange" in props;
}

interface ImageAreaContentProps {
  value: string | File | null;
  onChange: (v: string | File | null) => void;
  isStringValue: boolean;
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

function ImageAreaContent({
  value,
  onChange,
  isStringValue,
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
}: ImageAreaContentProps) {
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    if (!value) {
      setLocalPreview(null);
    } else if (typeof value === "string") {
      if (value.startsWith("data:")) {
        setLocalPreview(value);
      } else {
        fetchFileAsObjectUrl(value)
          .then((url) => {
            if (cancelled) { URL.revokeObjectURL(url); return; }
            objectUrl = url;
            setLocalPreview(url);
          })
          .catch(() => { if (!cancelled) setLocalPreview(value); });
      }
    } else if (value instanceof File) {
      const reader = new FileReader();
      reader.onloadend = () => { if (!cancelled) setLocalPreview(reader.result as string); };
      reader.readAsDataURL(value);
    }

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [value]);

  const handleFile = async (file: File) => {
    if (onUpload) {
      setIsUploading(true);
      try {
        const url = await onUpload(file);
        if (url) (onChange as (v: string | null) => void)(url);
      } finally {
        setIsUploading(false);
      }
      return;
    }

    if (isStringValue) {
      const reader = new FileReader();
      reader.onloadend = () =>
        (onChange as (v: string | null) => void)(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      (onChange as (v: File | null) => void)(file);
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
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleClear = () => setShowConfirm(true);

  const onConfirmClear = async () => {
    if (onDelete && typeof value === "string" && value.trim()) {
      try {
        await onDelete(value);
      } catch {
        console.error("Error al eliminar la imagen");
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
        accept="image/*"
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
            Subiendo imagen...
          </Typography>
        </Box>
      ) : value ? (
        <Box
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="relative border-2 border-dashed rounded-lg overflow-hidden bg-white"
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
          <Box
            component="img"
            src={localPreview || ""}
            className="w-full h-full rounded-lg"
            alt="Preview"
            sx={
              hasCustomSize
                ? { width: "100%", height: "100%", objectFit }
                : { maxHeight: 240, width: "100%", objectFit }
            }
          />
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
        title="¿Eliminar imagen?"
        content="Estás a punto de eliminar esta imagen. Esta acción no se puede deshacer."
        question="¿Deseas continuar con la eliminación?"
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />
    </>
  );
}

export const ImageArea = (props: ImageAreaProps) => {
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
    emptyIcon ?? <PhotoIcon className={hasCustomSize ? "w-8 h-8" : "w-6 h-6"} />;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const contentProps = {
    emptyTitle,
    emptySubtitle,
    emptyIcon: resolvedEmptyIcon,
    uploadButtonLabel,
    hasCustomSize,
    customWidth,
    customHeight,
    objectFit,
    fileInputRef,
    onUpload: props.onUpload,
    onDelete: props.onDelete,
  };

  const useStringValue = isControlledProps(props) || !!props.onUpload;

  return (
    <Box>
      {label ? (
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          {label}
        </Typography>
      ) : null}
      {isControlledProps(props) ? (
        <ImageAreaContent
          {...contentProps}
          value={props.value}
          onChange={props.onChange}
          isStringValue={true}
        />
      ) : (
        <Controller
          name={props.name}
          control={props.control!}
          render={({ field: { value, onChange } }) => (
            <ImageAreaContent
              {...contentProps}
              value={value}
              onChange={onChange}
              isStringValue={useStringValue}
            />
          )}
        />
      )}
    </Box>
  );
};
