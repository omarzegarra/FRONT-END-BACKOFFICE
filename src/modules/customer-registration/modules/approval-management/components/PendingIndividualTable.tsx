"use client";

import { useEffect, useState } from "react";
import { Box, Checkbox, Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CircleCheckGreenIcon } from "@global/icons";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { toast } from "react-toastify";
import { useGetPendingIndividual } from "../hooks/useGetPendingIndividual";
import { useResolveApproval } from "../hooks/useResolveApproval";
import { useApprovalPermissions } from "../hooks/useApprovalPermissions";
import { PendingIndividualRows } from "./PendingIndividualRows";
import { IndividualDetailModal } from "./IndividualDetailModal";
import { RejectReasonModal } from "./RejectReasonModal";

const COLUMNS = [
  { id: "checkbox", label: "", width: "60px" },
  { id: "company", label: "Empresa", width: "175px" },
  { id: "linkageType", label: "Tipo de vinculación", width: "150px" },
  { id: "documentNumber", label: "N° Documento", width: "150px" },
  { id: "name", label: "Nombre/Razón social", width: "200px" },
  { id: "relation", label: "Relación", width: "150px" },
  { id: "position", label: "Cargo", width: "100px" },
  { id: "requestDate", label: "F. Solicitud", width: "170px" },
  { id: "requestedBy", label: "Solicitado por", width: "150px" },
  { id: "acciones", label: "Ver", width: "90px" },
];

export const PendingIndividualTable = () => {
  const { pendingList, isFetching, isLoading, setUrlPage, totalPages, totalElement, page, size } =
    useGetPendingIndividual();

  const { parentRef, virtualizer } = useVirtualizedRows({ items: pendingList, estimateSize: 200 });
  const { usuario } = useApprovalPermissions();
  const [selected, setSelected] = useState<number[]>([]);
  const [showReject, setShowReject] = useState(false);

  // Al aprobar/rechazar el último registro de una página, esa página deja de
  // existir. El SP calcula TOTAL_REGISTROS con COUNT(*) OVER() *dentro* del
  // mismo cursor paginado -- si el OFFSET/FETCH de esa página ya no devuelve
  // filas, no hay ninguna fila que cargue el total real y Java lo recibe en 0
  // (ver mapearPendientesIndividual). Por eso NO se puede confiar en
  // totalPages cuando la lista viene vacía -- se retrocede una página en ese
  // caso, que sí trae metadata correcta.
  useEffect(() => {
    if (isFetching || page <= 1) return;
    if (pendingList.length === 0) {
      setUrlPage({ page: page - 1, size });
    }
  }, [isFetching, pendingList.length, page, size, setUrlPage]);

  const { resolve, isPending } = useResolveApproval(() => {
    setSelected([]);
    setShowReject(false);
  });

  // La selección persiste entre páginas (bulk selection), por eso "todos
  // seleccionados" y el toggle de la cabecera operan solo sobre los ids de
  // la página actual, sin tocar lo ya seleccionado en otras páginas.
  const currentPageIds = pendingList.map((r) => r.id);
  const allSelected = pendingList.length > 0 && currentPageIds.every((id) => selected.includes(id));

  const toggleAll = () => {
    setSelected((prev) =>
      allSelected
        ? prev.filter((id) => !currentPageIds.includes(id))
        : [...new Set([...prev, ...currentPageIds])]
    );
  };

  const toggleOne = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAprobarSeleccionados = () => {
    if (selected.length === 0) {
      toast.error("Selecciona al menos un registro.");
      return;
    }
    resolve({ ids: selected, accion: "APROBAR", usuario });
  };

  const handleRechazarSeleccionados = () => {
    if (selected.length === 0) {
      toast.error("Selecciona al menos un registro.");
      return;
    }
    setShowReject(true);
  };

  return (
    <>
      <IndividualDetailModal />
      <RejectReasonModal
        open={showReject}
        count={selected.length}
        isPending={isPending}
        onClose={() => setShowReject(false)}
        onConfirm={(motivo) => resolve({ ids: selected, accion: "RECHAZAR", usuario, motivo })}
      />

      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        {selected.length > 0 && (
          <div className="flex items-center justify-between bg-blue-50 rounded-md px-4 py-2 mb-3">
            <span className="text-sm text-black">
              <span className="font-semibold">{selected.length}</span> seleccionado(s)
            </span>
            <div className="flex gap-3">
              <CustomButton
                type="button"
                variant="outline"
                className="!border-red-400 !text-red-400"
                sizes="sm"
                onClick={handleRechazarSeleccionados}
                disabled={isPending}
              >
                Rechazar seleccionados
              </CustomButton>
              <CustomButton
                type="button"
                sizes="sm"
                className="inline-flex items-center gap-2"
                onClick={handleAprobarSeleccionados}
                disabled={isPending}
              >
                <CircleCheckGreenIcon sx={{ fontSize: "16px" }} />
                Aprobar seleccionados
              </CustomButton>
            </div>
          </div>
        )}

        {isLoading ? (
          <Skeleton variant="rectangular" height="400px" />
        ) : pendingList.length === 0 ? (
          <div className="text-center py-10 text-gray-400">No hay solicitudes individuales pendientes.</div>
        ) : (
          <CustomTableContainer classNameTable="w-full table-fixed" data={virtualizer.getVirtualItems()} parentRef={parentRef}>
            <CustomTableHead>
              <TableRow>
                {COLUMNS.map((col) =>
                  col.id === "checkbox" ? (
                    <CustomTableCell align="center" width={col.width} key={col.id}>
                      <Checkbox checked={allSelected} onChange={toggleAll} />
                    </CustomTableCell>
                  ) : (
                    <CustomTableCell align="center" width={col.width} key={col.id}>
                      {col.label}
                    </CustomTableCell>
                  )
                )}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = pendingList[virtualRow.index];
                return (
                  <TableRow
                    data-index={virtualRow.index}
                    key={virtualRow.index}
                    ref={virtualizer.measureElement}
                    style={{
                      transform: `translateY(${virtualRow.start}px)`,
                      position: "absolute",
                      width: "100%",
                      backgroundColor: "#FFF",
                      display: "table",
                      tableLayout: "fixed",
                    }}
                  >
                    <PendingIndividualRows
                      key={virtualRow.index}
                      dataTable={row}
                      isSelected={selected.includes(row.id)}
                      onToggleSelected={toggleOne}
                    />
                  </TableRow>
                );
              })}
            </CustomTableBody>
          </CustomTableContainer>
        )}

        <div className="mt-[25px] mb-3 flex justify-between w-full">
          {isLoading ? (
            <Skeleton variant="rectangular" height={50} className="w-full" />
          ) : (
            <>
              <TotalElementSelect totalElement={totalElement} setUrlParams={setUrlPage} size={size} />
              <div className="flex items-center gap-3">
                {totalPages > 0 && (
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    Página {page} de {totalPages}
                  </span>
                )}
                <PaginationTable totalPages={totalPages} setUrlParams={setUrlPage} pageParams={page} />
              </div>
            </>
          )}
        </div>
      </Box>
    </>
  );
};
