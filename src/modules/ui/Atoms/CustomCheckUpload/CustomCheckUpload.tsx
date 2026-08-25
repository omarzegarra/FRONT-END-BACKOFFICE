import TrashIcon from "@global/icons/modules/TrashIcon";
import UploadIcon from "@global/icons/modules/UploadIcon";
import { cn } from "@global/utils/mergeClasses";
import React, { useEffect, useRef } from "react";
import { Controller, Control, FieldValues, Path, useWatch } from "react-hook-form";
import { toast } from "react-toastify";

type Props<T extends FieldValues> = {
  control: Control<T>;
  nameCheck: Path<T>;
  nameFile: Path<T>;
  label: string;
  labelButton: string;
  labelSecondButton: string;
  hint?: string;
  requiredUpload?: boolean;
  accept?: string;
  maxSizeMB?: number;
  className?: string;

  iconUpload?: React.ReactNode;
  iconSecondButton?: React.ReactNode;

  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  useCustomAction?: boolean;

  hidePrimary?: boolean;
  alwaysShowSecondary?: boolean;
  messageType?: boolean;

  disabledCheck?: boolean;

};

const isFile = (v: unknown): v is File => v instanceof File;

export function CustomCheckUpload<T extends FieldValues>({
  control,
  nameCheck,
  nameFile,
  label,
  labelButton,
  labelSecondButton,
  hint,
  requiredUpload = false,
  accept = ".pdf,.jpg,.jpeg,.png",
  maxSizeMB = 10,
  className,
  iconUpload,
  iconSecondButton,
  onPrimaryAction,
  onSecondaryAction,
  useCustomAction,
  hidePrimary,
  alwaysShowSecondary,
  messageType = false,
  disabledCheck,
}: Props<T>) {
  const checked = useWatch({ control, name: nameCheck as any }) as boolean;
  const disabledUpload = requiredUpload ? false : !checked;
  const maxBytes = maxSizeMB * 1024 * 1024;

  return (
    <div className={`flex items-center justify-between gap-3 rounded-xl border border-blue-300 p-3 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <Controller
          control={control}
          name={nameCheck}
          render={({ field }) => (
            <input
              type="checkbox"
              className="size-4 accent-blue-500"
              checked={requiredUpload ? true : Boolean(field.value)}
              onChange={(e) => field.onChange(e.target.checked)}
              disabled={requiredUpload || disabledCheck}
            />
          )}
        />
        <div className="text-blue-400 text-sm">
          <span className="font-medium">{label}</span>{" "}
          {hint && <span className="opacity-70">{hint}</span>}
        </div>
      </div>

      <Controller
        control={control}
        name={nameFile}
        render={({ field, fieldState }) => {
          const value = field.value as unknown;
          const filename = isFile(value) ? value.name : "";

          return (
            <div className="flex items-center gap-3">
              {filename && (
                <span className="text-xs text-blue-400 truncate max-w-[240px]">
                  {filename}
                </span>
              )}
              {!filename && messageType && (
                <span className="text-xs text-gray-400">
                  Solo se puede subir {accept}
                </span>
              )}
              {!hidePrimary && (
                useCustomAction ? (
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center justify-center rounded-xl border border-blue-300 px-3 py-2",
                      "text-sm text-blue-400 whitespace-nowrap shrink-0 min-w-[140px] text-center",
                      disabledUpload ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                    )}
                    onClick={onPrimaryAction}
                    disabled={disabledUpload}
                  >
                    {iconUpload ?? <UploadIcon className="w-4 h-4" />}
                    <span>{labelButton}</span>
                  </button>
                ) : (
                    <label
                      className={cn(
                        "inline-flex items-center justify-center rounded-xl border border-blue-300 px-3 py-2",
                        "text-sm text-blue-400 whitespace-nowrap shrink-0 min-w-[140px] text-center",
                        disabledUpload ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                      )}
                    >
                      {iconUpload ?? <UploadIcon className="w-4 h-4" />}
                      <span className="pointer-events-none">{labelButton}</span>
                      <input
                        type="file"
                        className="hidden"
                        accept={accept}
                        disabled={disabledUpload}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          if (f.size > maxBytes) {
                            e.currentTarget.value = "";
                            toast.error(`El archivo no debe superar los ${maxSizeMB} MB`);
                            return;
                          }
                          field.onChange(f);
                          e.target.value = '';
                        }}
                      />
                    </label>
                )
              )}

              {(filename || alwaysShowSecondary) && (
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-xl border border-red-400 px-3 py-2 text-sm text-red-400 min-w-[100px] hover:bg-red-50"
                  onClick={() => {
                    if (onSecondaryAction) {
                      onSecondaryAction();
                    } else {
                      field.onChange(null);
                    }
                  }}
                >
                  {iconSecondButton ?? <TrashIcon className="w-4 h-4" />}
                  {labelSecondButton}
                </button>
              )}


              {fieldState.error && (
                <span className="text-red-500 text-xs">{fieldState.error.message}</span>
              )}
              
            </div>
          );
        }}
      />
    </div>
  );
}