import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { MessageTextIcon } from "@global/icons";
import { formatDateTimeDDMMYYYYHHmm } from "@global/utils/formatDate";
import { getRelatedHistory } from "../../related-management/services/related-management.service";
import { IHistoryItem } from "../../related-management/interfaces/related-management.interface";

interface Props {
  open: boolean;
  idVinculacion: number | null;
  onClose: () => void;
}

const ETIQUETA_EVENTO: Record<string, string> = {
  RECHAZADO: "Rechazo de gerencia",
  ELIMINACION: "Solicitud del editor",
  REENVIADO: "Comentario del editor",
};

const PAGE_SIZE = 5;

export const HistorialComentariosModal = ({ open, idVinculacion, onClose }: Props) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (open) setPage(1);
  }, [open, idVinculacion]);

  const { data, isLoading } = useQuery({
    queryKey: ["related-history", idVinculacion],
    queryFn: () => getRelatedHistory(idVinculacion as number),
    enabled: open && !!idVinculacion,
  });

  const comentarios = (data?.data ?? []).filter((item: IHistoryItem) => item.motivo?.trim());
  const totalPages = Math.ceil(comentarios.length / PAGE_SIZE);
  const comentariosPagina = comentarios.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (!open) return null;

  return (
    <CustomModal open={open} onClose={onClose} width="600px" hideCloseButton>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageTextIcon />
            <h3 className="text-lg font-semibold text-blue-400">Historial de comentarios</h3>
          </div>
          <ButtonCloseModal onClose={onClose} className="static" />
        </div>

        {isLoading ? (
          <div className="text-center py-6 text-gray-400 text-sm">Cargando...</div>
        ) : comentarios.length === 0 ? (
          <div className="text-center py-6 text-gray-400 text-sm">No hay comentarios registrados.</div>
        ) : (
          <div className="space-y-3">
            {comentariosPagina.map((item: IHistoryItem) => {
              const esRechazo = item.tipoEvento === "RECHAZADO";
              return (
                <div
                  key={item.version}
                  className={`rounded-md border p-3 ${
                    esRechazo ? "bg-red-50 border-red-100" : "bg-blue-50 border-blue-100"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span className="font-semibold">
                      {ETIQUETA_EVENTO[item.tipoEvento] || item.tipoEvento}
                    </span>
                    <span>{formatDateTimeDDMMYYYYHHmm(item.fecha)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">{item.usuario}</div>
                  <div className="text-sm text-black whitespace-pre-wrap">{item.motivo}</div>
                </div>
              );
            })}

            {totalPages > 1 && (
              <div className="flex justify-center pt-1">
                <PaginationTable
                  totalPages={totalPages}
                  setUrlParams={({ page: newPage }) => setPage(newPage)}
                  pageParams={page}
                />
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end pt-1">
          <CustomButton type="button" variant="outline" onClick={onClose}>
            Cerrar
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
