"use client"

import { useRef, useState } from "react"
import { ArchivoItem } from "./ArchivoItem"
import { DocumentArrowUpIcon } from "@heroicons/react/24/outline"

interface Props {
  multiple?: boolean
  accept?: string
  files: File[] | File | null
  onChange: (files: any) => void
  title: string
  fullWidth?: boolean
}

export const UploadBox: React.FC<Props> = ({
  multiple = false,
  accept,
  files,
  onChange,
  title,
  fullWidth = false
}) => {

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [dragging, setDragging] = useState(false)

  const handleFiles = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return

    if (multiple) {
      const arr = Array.from(selectedFiles)
      onChange([...(files as File[]), ...arr])
    } else {
      onChange(selectedFiles[0])
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {

    e.preventDefault()
    e.stopPropagation()

    setDragging(false)

    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className={fullWidth ? "w-full" : "max-w-[700px] mx-auto"}>

      <label className="block text-sm font-medium text-gray-700 mb-2">
        {title}
      </label>

      <div onDragOver={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragging(true)
      }}
        onDragLeave={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setDragging(false)
        }}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center transition cursor-pointer
          ${dragging
            ? "border-blue-500 bg-blue-50 shadow-sm"
            : "border-blue-200 bg-white hover:bg-blue-50/60 hover:border-blue-400"
          }
        `}>

        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
          <DocumentArrowUpIcon className="w-5 h-5" />
        </div>

        <p className="text-[#1E2A5A] font-medium">
          Arrastra o sube tus archivos
        </p>

        <p className="text-sm text-gray-500 mt-1">
          {accept}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ""
          }}
        />

        <button
          type="button"
          className="mt-4 px-4 py-2 border border-blue-200 rounded-md bg-white text-[#1E2A5A] font-medium hover:bg-blue-50"
        >
          Seleccionar archivo
        </button>

      </div>

      {/* SINGLE */}
      {!multiple && files && (
        <ArchivoItem
          nombre={(files as File).name}
          tamanio={(files as File).size}
          onRemove={() => onChange(null)}
        />
      )}

      {/* MULTIPLE */}
      {multiple && (files as File[])?.length > 0 && (
        (files as File[]).map((f, i) => (
          <ArchivoItem
            key={i}
            nombre={f.name}
            tamanio={f.size}
            onRemove={() => {
              const updated = [...(files as File[])]
              updated.splice(i, 1)
              onChange(updated)
            }}
          />
        ))
      )}

    </div>
  )
}
