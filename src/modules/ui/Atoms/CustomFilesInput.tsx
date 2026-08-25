import { ClipFileIcon, CloseTransparentIcon } from "@global/icons";
import { cn } from "@global/utils/mergeClasses";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface CustomFilesInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
  classNameFiles?: React.HTMLAttributes<HTMLDivElement>["className"];
  disabled?: boolean;
}

export const CustomFilesInput = <T extends FieldValues>({
  name,
  control,
  classNameContainer,
  classNameFiles,
  disabled
}: CustomFilesInputProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const { onChange, onBlur, value } = field;

        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
          const files = Array.from(event.target.files || []);
          console.log(files);
          onChange(files);
        };

        const handleRemoveFile = (file: File) => {
          const files = Array.from(value as File[]);
          files.splice(files.indexOf(file), 1);
          onChange(files);
        };

        return (
          <div className={cn("flex flex-col gap-2 w-full", classNameContainer)}>
            {(value as File[])?.length > 0 && (
              <div className={cn("flex gap-2 items-center overflow-x-auto", classNameFiles)}>
                {value &&
                  Array.from(value as File[]).map((file, index) => (
                    <div
                      key={index}
                      className="border border-[#9DBFF5] rounded bg-[#E7F0FD] p-2 flex items-center gap-2"
                    >
                      <div className="flex flex-col w-max">
                        <span className="text-blue-200 text-xs font-normal">
                          {file.name}
                        </span>
                        <span className="text-xs font-normal text-[#4C4B4B]">
                          ({file.size} mb)
                        </span>
                      </div>
                      <button
                        type="button"
                        className="text-red-100 cursor-pointer"
                        onClick={() => handleRemoveFile(file)}
                      >
                        <CloseTransparentIcon sx={{ fontSize: "12px" }} />
                      </button>
                    </div>
                  ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => document.getElementById("file_input")?.click()}
              className="text-blue-200 border font-medium border-blue-200 rounded-lg flex items-center justify-between px-6 py-3 w-[220px]"
            >
              <ClipFileIcon sx={{ fontSize: "20px" }} />
              Adjuntar archivos
            </button>
            <input
              id="file_input"
              multiple
              className="hidden"
              type="file"
              disabled={disabled}
              onChange={handleChange}
            />
          </div>
        );
      }}
    />
  );
};
