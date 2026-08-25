import { DocumentUploadIcon, PencilEditIcon, PrinterIcon } from "@global/icons";

interface Props {
  onDownloadPdf: () => void;
  onEditPuntajes: () => void;
}

export const HeaderOptions = ({ onDownloadPdf, onEditPuntajes }: Props) => {
  return (
    <header className="flex gap-4 items-center justify-end">
      <button
        type="button"
        aria-label="Imprimir"
        className="p-3 bg-blue-200 rounded-[10px] transition-colors hover:bg-blue-300 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
      >
        <PrinterIcon aria-hidden="true" className="text-white text-xl" />
      </button>

      <button
        type="button"
        aria-label="Descargar PDF"
        className="p-3 bg-blue-200 rounded-[10px] transition-colors hover:bg-blue-300 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        onClick={onDownloadPdf}
      >
        <DocumentUploadIcon aria-hidden="true" className="text-white text-xl" />
      </button>

      <button
        type="button"
        aria-label="Editar puntajes"
        className="p-3 bg-blue-200 rounded-[10px] transition-colors hover:bg-blue-300 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        onClick={onEditPuntajes}
      >
        <PencilEditIcon aria-hidden="true" className="text-white text-xl" />
      </button>

      <button
        type="button"
        className="py-3 px-6 bg-blue-200 rounded-[10px] text-white transition-colors hover:bg-blue-300 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
      >
        Compartir
      </button>
    </header>
  );
};
