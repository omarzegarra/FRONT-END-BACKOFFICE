import {
  Box,
  TextField,
  Typography,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { PdfAddIcon, TrashIcon } from "@global/icons";
import { Controller, Control } from "react-hook-form";
import { useRef, useState } from "react";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { PdfFileAreaProps } from "../interfaces/PdfFileAreaProps";

function isControlMode(
  props: PdfFileAreaProps,
): props is PdfFileAreaProps & { name: string; control: Control<any> } {
  return "control" in props && props.control != null && "name" in props;
}

function renderPdfField(
  value: string | File | null,
  onChange: (v: string | File | null) => void,
  fileInputRef: React.RefObject<HTMLInputElement | null>,
  isUploading: boolean,
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  onClear: () => void,
  onUpload?: (file: File) => Promise<string | null>,
  onDelete?: (fileUrlOrName: string) => Promise<void>,
) {
  const fileName =
    value instanceof File
      ? value.name
      : typeof value === "string"
        ? (value.includes("/") ? value.split("/").pop() : value) || ""
        : "";

  return (
    <Box className="flex items-center gap-2" sx={{ alignItems: "stretch" }}>
      <TextField
        value={fileName}
        placeholder="nombre_archivo.pdf"
        variant="outlined"
        InputProps={{
          readOnly: true,
          ...(fileName && {
            endAdornment: (
              <IconButton
                size="small"
                onClick={onClear}
                sx={{ color: "#dc2626", p: 0.5, mr: -0.5 }}
              >
                <TrashIcon sx={{ fontSize: 18 }} />
              </IconButton>
            ),
          }),
        }}
        sx={{
          flex: 1,
          "& .MuiOutlinedInput-root": {
            height: 44,
            borderRadius: "12px",
            backgroundColor: "#ffffff",
            borderColor: "#e5e7eb",
          },
        }}
      />
      <IconButton
        size="medium"
        onClick={() => !isUploading && fileInputRef.current?.click()}
        disabled={isUploading}
        sx={{
          width: 44,
          height: 44,
          borderRadius: "9.5px",
          border: "1px solid #1164E7",
          backgroundColor: "#ffffff",
          color: "#1164E7",
          "&:hover": {
            backgroundColor: "rgba(17, 100, 231, 0.08)",
            borderColor: "#1164E7",
          },
        }}
      >
        {isUploading ? (
          <CircularProgress size={22} sx={{ color: "#1164E7" }} />
        ) : (
          <PdfAddIcon sx={{ fontSize: 22 }} />
        )}
      </IconButton>
      <input
        type="file"
        accept=".pdf"
        hidden
        ref={fileInputRef}
        onChange={onFileChange}
      />
    </Box>
  );
}

export const PdfFileArea = (props: PdfFileAreaProps) => {
  const { label, onUpload, onDelete } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef<((value: File | string | null) => void) | null>(
    null,
  );
  const currentValueRef = useRef<File | string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: File | string | null) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    if (onUpload) {
      setIsUploading(true);
      try {
        const url = await onUpload(file);
        if (url) onChange(url);
      } finally {
        setIsUploading(false);
      }
      return;
    }
    onChange(file);
  };

  const handleClear = () => {
    const value = currentValueRef.current;
    const hasValue = value != null && String(value).trim() !== "";
    if (onDelete && hasValue) {
      setShowConfirm(true);
    } else {
      onChangeRef.current?.(null);
    }
  };
  const onCancelClear = () => setShowConfirm(false);

  const onConfirmClear = async () => {
    const value = currentValueRef.current;
    if (onDelete && typeof value === "string" && value.trim()) {
      try {
        await onDelete(value);
      } catch {}
    }
    onChangeRef.current?.(null);
    setShowConfirm(false);
  };

  const fieldContent = isControlMode(props) ? (
    <Controller
      name={props.name}
      control={props.control}
      render={({ field: { value, onChange } }) => {
        onChangeRef.current = onChange;
        currentValueRef.current = value;
        return renderPdfField(
          value,
          onChange,
          fileInputRef,
          isUploading,
          (e) => handleFileChange(e, onChange),
          handleClear,
          onUpload,
          onDelete,
        );
      }}
    />
  ) : (
    (() => {
      const value = props.value ?? "";
      const onChange = props.onChange;
      onChangeRef.current = (v: File | string | null) =>
        onChange(typeof v === "string" ? v : v instanceof File ? v.name : "");
      currentValueRef.current = value;
      return renderPdfField(
        value,
        (v) =>
          onChange(typeof v === "string" ? v : v instanceof File ? v.name : ""),
        fileInputRef,
        isUploading,
        (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          e.target.value = "";
          if (onUpload) {
            setIsUploading(true);
            onUpload(file)
              .then((url) => {
                if (url) onChange(url);
              })
              .finally(() => setIsUploading(false));
            return;
          }
          onChange(file.name);
        },
        handleClear,
        onUpload,
        onDelete,
      );
    })()
  );

  return (
    <Box>
      <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
        {label}
      </Typography>
      {fieldContent}
      <CustomModalConfirmation
        open={showConfirm}
        onClose={onCancelClear}
        onConfirm={onConfirmClear}
        title="¿Eliminar archivo PDF?"
        content="Estás a punto de eliminar este archivo. Esta acción no se puede deshacer."
        question="¿Deseas continuar con la eliminación?"
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />
    </Box>
  );
};
