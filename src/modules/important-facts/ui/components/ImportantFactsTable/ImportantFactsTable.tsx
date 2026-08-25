"use client";

import { Box, Paper, Skeleton, TableRow, Tooltip } from "@mui/material";
import { useEffect, useMemo } from "react";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { IImportantFactsRowDisplay } from "../../../interfaces/important-facts.interface";
import { EyeIconNew, PencilEditIcon, CancelCircleIconNew, RevisorIcon, ObservarIcon } from "@global/icons";

interface ImportantFactsTableProps {
  data: IImportantFactsRowDisplay[];
  loading: boolean;
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (size: number) => void;
  onVer: (id: number | string) => void;
  onEdit: (id: number | string) => void;
  onDelete: (id: number | string) => void;
  onApprove?: (id: number | string) => void;
  onObserve?: (id: number | string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
  canApprove?: boolean;
  canObserve?: boolean;
}

export const ImportantFactsTable = ({
  data,
  loading,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onVer,
  onEdit,
  onDelete,
  onApprove,
  onObserve,
  canEdit = true,
  canDelete = true,
  canApprove = false,
  canObserve = false,
}: ImportantFactsTableProps) => {
  const DEFAULT_ROWS_PER_PAGE = 5;
  const totalElements = data.length;
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const availablePageSizes = useMemo(() => {
    const baseSizes = [5, 10, 20];
    const nextSizes = baseSizes.filter((size) => size <= totalElements);

    if (totalElements > 0 && !nextSizes.includes(totalElements)) {
      nextSizes.push(totalElements);
    }

    return Array.from(new Set(nextSizes)).sort((a, b) => a - b);
  }, [totalElements]);

  useEffect(() => {
    if (totalElements <= 0) return;

    const targetPageSize = Math.min(DEFAULT_ROWS_PER_PAGE, totalElements);

    if (rowsPerPage > totalElements) {
      onRowsPerPageChange(totalElements);
      onPageChange(0);
      return;
    }

    if (rowsPerPage < targetPageSize) {
      onRowsPerPageChange(targetPageSize);
      onPageChange(0);
    }
  }, [onPageChange, onRowsPerPageChange, rowsPerPage, totalElements]);

  useEffect(() => {
    if (totalPages > 0 && page > totalPages - 1) {
      onPageChange(totalPages - 1);
    }
  }, [page, onPageChange, totalPages]);

  const paginatedData =
    rowsPerPage > 0
      ? data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      : data;
  const showReviewActions = canApprove || canObserve;
  const tableColSpan = showReviewActions ? 5 : 4;
  const isApprovedStatus = (estado: string) => {
    const normalizedStatus = String(estado ?? "").toUpperCase();
    return normalizedStatus === "F" || normalizedStatus === "A" || normalizedStatus === "APROBADO";
  };
  const getStatusStyle = (estado: string) => {
    const normalizedStatus = String(estado ?? "").toUpperCase();

    if (normalizedStatus === "P" || normalizedStatus === "PENDIENTE") {
      return {
        bgcolor: "#FEFFD3",
        color: "#E3BE00",
      };
    }

    if (normalizedStatus === "O" || normalizedStatus === "OBSERVADO") {
      return {
        bgcolor: "#FEEBEC",
        color: "#D71344",
      };
    }

    if (normalizedStatus === "F" || normalizedStatus === "A" || normalizedStatus === "APROBADO") {
      return {
        bgcolor: "#E7F7EE",
        color: "#12AC59",
      };
    }

    return {
      bgcolor: "#E7F7EE",
      color: "#12AC59",
    };
  };

  return (
    <Box sx={{ mt: 1 }}>
      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Skeleton variant="rectangular" width="100%" height={450} />
          <Skeleton variant="rectangular" width="100%" height={50} />
        </Box>
      ) : (
      <Paper
        sx={{ bgcolor: "transparent", borderRadius: 1, p: 0, boxShadow: "none", mt: 2, overflow: "hidden" }}
      >
        <CustomTableContainer
          data={paginatedData}
          classNameTable="overflow-hidden rounded-2xl bg-white"
        >
          <CustomTableHead>
            <TableRow>
              <CustomTableCell
                align="center"
                className="text-white !font-medium"
                width={180}
              >
                Fecha
              </CustomTableCell>
              <CustomTableCell
                align="center"
                className="text-white !font-medium"
              >
                Hecho de importancia
              </CustomTableCell>
              <CustomTableCell
                align="center"
                className="text-white !font-medium"
                width={180}
              >
                Estado
              </CustomTableCell>
              {showReviewActions && (
              <CustomTableCell
                align="center"
                className="text-white !font-medium"
                width={180}
              >
                Revisión
              </CustomTableCell>
              )}
              <CustomTableCell
                align="center"
                className="text-white !font-medium"
                width={180}
              >
                Acción
              </CustomTableCell>
            </TableRow>
          </CustomTableHead>
          <CustomTableBody>
            {data.length > 0 &&
              paginatedData.map((row) => (
                <TableRow key={row.id} className="border-t border-gray-100 align-top">
                  {(() => {
                    const reviewDisabled = isApprovedStatus(row.estado);
                    const reviewDisabledColor = "#B3B3B3";
                    return (
                      <>
                  <CustomTableCell align="center">
                    {row.fechaHecho}
                  </CustomTableCell>
                  <CustomTableCell align="center">
                    {row.primerResumen}
                  </CustomTableCell>
<CustomTableCell align="center">
                    <Box
                      component="span"
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "10px 16px",
                        gap: "10px",
                        width: "168px",
                        height: "34px",
                        borderRadius: "5px",
                        fontWeight: 500,
                        fontSize: "14px",
                        lineHeight: "120%",
                        ...getStatusStyle(row.estado),
                      }}
                    >
                      {row.estado}
                    </Box>
                  </CustomTableCell>
                  {showReviewActions && (
                    <CustomTableCell
                      align="center"
                      sx={{
                        padding: "10px 16px",
                        width: "150px",
                        height: "54px",
                        borderBottom: "1px solid #E7E8EB",
                      }}
                    >
                      <div className="flex items-center justify-center gap-2 w-full">
                        {canApprove && (
                          <Tooltip title="Aprobar registro" placement="top" arrow>
                            <span>
                              <button
                                type="button"
                                onClick={() => onApprove?.(row.id)}
                                disabled={isApprovedStatus(row.estado)}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                                style={{ background: "none", border: "none" }}
                              >
                                <RevisorIcon
                                  iconColor={reviewDisabled ? reviewDisabledColor : "#6CBD45"}
                                  sx={{ width: "24px", height: "24px" }}
                                />
                              </button>
                            </span>
                          </Tooltip>
                        )}
                        {canObserve && (
                          <Tooltip title="Observar registro" placement="top" arrow>
                            <span>
                              <button
                                type="button"
                                onClick={() => onObserve?.(row.id)}
                                disabled={isApprovedStatus(row.estado)}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                                style={{ background: "none", border: "none" }}
                              >
                                <ObservarIcon
                                  iconColor={reviewDisabled ? reviewDisabledColor : "#D71344"}
                                  sx={{ width: "24px", height: "24px" }}
                                />
                              </button>
                            </span>
                          </Tooltip>
                        )}
                      </div>
                    </CustomTableCell>
                  )}
<CustomTableCell 
                    align="center"
                    sx={{
                      padding: "10px 16px",
                      width: "150px",
                      height: "54px",
                      borderBottom: "1px solid #E7E8EB",
                    }}
                  >
<div className="flex items-center justify-center gap-2 w-full">
                      <Tooltip title="Ver registro" placement="top" arrow>
                        <button
                          type="button"
                          onClick={() => onVer(row.id)}
                          className="cursor-pointer text-[#4466FF]"
                          style={{ background: "none", border: "none" }}
                        >
                          <EyeIconNew />
                        </button>
                      </Tooltip>
                      
                      {canEdit && (
                        <Tooltip title="Editar registro" placement="top" arrow>
                          <button
                            type="button"
                            onClick={() => onEdit(row.id)}
                            className="cursor-pointer text-[#4466FF]"
                            style={{ background: "none", border: "none" }}
                          >
                            <PencilEditIcon />
                          </button>
                        </Tooltip>
                      )}
                      
                      {canDelete && (
                        <Tooltip title="Eliminar registro" placement="top" arrow>
                          <button
                            type="button"
                            onClick={() => onDelete(row.id)}
                            className="cursor-pointer text-[#4466FF]"
                            style={{ background: "none", border: "none" }}
                          >
                            <CancelCircleIconNew />
                          </button>
                        </Tooltip>
                      )}
                    </div>
                  </CustomTableCell>
                      </>
                    );
                  })()}
                </TableRow>
              ))}
          </CustomTableBody>
        </CustomTableContainer>

        {data.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3">
            <div className="text-blue-300 flex gap-x-2 items-center text-xs lg:text-base">
              <span>Mostrar</span>
              <select
                name="quantity"
                className="border-blue-400 border bg-white rounded-[10px] py-2 p-[10px]"
                value={rowsPerPage}
                onChange={(e) => {
                  onRowsPerPageChange(Number(e.target.value));
                  onPageChange(0);
                }}
              >
                {availablePageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span>de {totalElements} entradas</span>
            </div>
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={(params) => {
                if (params.page) {
                  onPageChange(params.page - 1);
                }
              }}
              pageParams={page + 1}
            />
          </div>
        )}
      </Paper>
      )}
    </Box>
  );
};
