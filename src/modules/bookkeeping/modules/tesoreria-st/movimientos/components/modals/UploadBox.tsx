"use client"

import { useRef } from "react"
import { ArchivoItem } from "./ArchivoItem"

interface Props {
  multiple?: boolean
  accept?: string
  files: File[] | File | null
  onChange: (files: any) => void
  title: string
}

export const UploadBox: React.FC<Props> = ({
  multiple = false,
  accept,
  files,
  onChange,
  title
}) => {

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return

    if (multiple) {
      const arr = Array.from(selectedFiles)
      onChange([...(files as File[]), ...arr])
    } else {
      onChange(selectedFiles[0])
    }
  }

  return (
    <div className="max-w-[700px] mx-auto">

      <label className="block text-sm font-medium text-gray-700 mb-2">
        {title}
      </label>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition">

        <p className="text-gray-500">
          Arrastra o sube tus archivos
        </p>

        <p className="text-sm text-gray-400 mt-1">
          {accept}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          className="hidden"
          onChange={(e)=>{
            handleFiles(e.target.files)
            e.target.value = ""
          }}
        />

        <button
          onClick={()=>fileInputRef.current?.click()}
          className="mt-4 px-4 py-2 border rounded-md bg-white"
        >
          Seleccionar archivo
        </button>

      </div>

      {/* SINGLE */}
      {!multiple && files && (
        <ArchivoItem
          nombre={(files as File).name}
          tamanio={(files as File).size}
          onRemove={()=>onChange(null)}
        />
      )}

      {/* MULTIPLE */}
      {multiple && (files as File[])?.length > 0 && (
        (files as File[]).map((f, i) => (
          <ArchivoItem
            key={i}
            nombre={f.name}
            tamanio={f.size}
            onRemove={()=>{
              const updated = [...(files as File[])]
              updated.splice(i,1)
              onChange(updated)
            }}
          />
        ))
      )}

    </div>
  )
}