"use client";

import { Skeleton, Table, TableContainer, Paper } from "@mui/material";
import { SolicitudesTableColumns } from "./SolicitudesTableColumns";
import { SolicitudesTableRows } from "./SolicitudesTableRows";
import { useSolicitudesTable } from "modules/notarias-proveedores/hooks/useSolicitudesTable";
import { ArrowLeftTableIcon } from "@global/icons";
import { generatePaginationNumber } from "@global/utils/generatePaginationNumber";

const PAGE_SIZE_OPTIONS = [5, 10, 25];

export const SolicitudesTable = () => {
  const { data, totalItems, isFetching, page, size, setPagination } =
    useSolicitudesTable();

  const totalPages = Math.ceil(totalItems / size);

  const goToPage = (target: number | string) => {
    if (target === "..." || +target < 1 || +target > totalPages) return;
    setPagination({ page: +target });
  };

  if (isFetching) {
    return <Skeleton variant="rectangular" height={200} className="rounded-xl" />;
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          overflowX: "auto",
          "&::-webkit-scrollbar": { height: "18px" },
          "&::-webkit-scrollbar-track": { background: "#74C947", borderRadius: "10px" },
          "&::-webkit-scrollbar-thumb": {
            background: "#FFFFFF",
            borderRadius: "20px",
            border: "2px solid transparent",
            backgroundClip: "content-box",
          },
        }}
      >
        <Table sx={{ minWidth: 650, "& .MuiTableCell-root": { fontSize: "0.8rem" } }}>
          <SolicitudesTableColumns />
          <SolicitudesTableRows data={data} />
        </Table>
      </TableContainer>

      {totalItems > 0 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          {/* Selector de filas */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Mostrar</span>
            <select
              value={size}
              onChange={(e) => setPagination({ size: parseInt(e.target.value, 10), page: 1 })}
              className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <span>de {totalItems} entradas</span>
          </div>

          {/* Paginación con números */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
              className="bg-[#F1F7FF] text-blue-400 rounded-lg flex items-center justify-center w-[36px] h-[32px] hover:bg-blue-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeftTableIcon sx={{ fontSize: "12px" }} />
            </button>

            {generatePaginationNumber(page, totalPages).map((p, i) => (
              <button
                key={i}
                type="button"
                disabled={p === "..."}
                onClick={() => goToPage(p)}
                className={`rounded-lg flex items-center justify-center min-w-[32px] h-[32px] px-1 text-sm
                  ${p === page
                    ? "bg-blue-400 text-white font-medium"
                    : p === "..."
                      ? "text-gray-400 cursor-default bg-transparent"
                      : "bg-[#F1F7FF] text-blue-400 hover:bg-blue-400 hover:text-white"
                  }`}
              >
                {p}
              </button>
            ))}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => goToPage(page + 1)}
              className="bg-[#F1F7FF] text-blue-400 rounded-lg flex items-center justify-center w-[36px] h-[32px] hover:bg-blue-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeftTableIcon sx={{ fontSize: "12px", transform: "rotate(180deg)" }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
