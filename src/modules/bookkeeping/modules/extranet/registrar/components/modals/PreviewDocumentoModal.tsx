"use client"

interface Props {
  show: boolean
  documentUrl: string | null
  loading: boolean
  error: string | null
  onClose: () => void
  onDownload: () => void
  onRetry: () => void
}

const PreviewDocumentoModal: React.FC<Props> = ({
  show,
  documentUrl,
  loading,
  error,
  onClose,
  onDownload,
  onRetry
}) => {

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="bg-white rounded-xl w-[90%] max-w-5xl shadow-xl">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b p-4">

          <h3 className="font-semibold text-lg">
            Vista previa del documento
          </h3>

          <div className="flex gap-2">

            <button
              onClick={onDownload}
              className="border px-3 py-1 rounded hover:bg-gray-100 text-sm"
            >
              Descargar
            </button>

            <button
              onClick={onClose}
              className="border px-3 py-1 rounded hover:bg-gray-100 text-sm"
            >
              Cerrar
            </button>

          </div>
        </div>

        {/* BODY */}
        <div className="p-4 h-[70vh]">

          {loading && (
            <div className="h-full flex items-center justify-center">
              <span>Cargando documento...</span>
            </div>
          )}

          {error && (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-center">
              <span className="text-red-600">{error}</span>

              <button
                onClick={onRetry}
                className="border px-4 py-2 rounded"
              >
                Reintentar
              </button>
            </div>
          )}

          {!loading && !error && documentUrl && (
            <iframe
              src={documentUrl + "#toolbar=1"}
              className="w-full h-full"
            />
          )}

        </div>

      </div>

    </div>
  )
}

export default PreviewDocumentoModal