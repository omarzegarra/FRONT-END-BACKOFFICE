"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { FilterSearchIcon } from "modules/global/icons";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useTableMainTransferencias } from "./useTableMainTransferencias";
import { ITransferencia } from "modules/transferencias/interfaces/response/listar-transferencia.interface";
import { VirtualizerContainerRows } from "modules/values/modules/custody/components/VirtualizerContainerRows";
import { RowTableTransferencia } from "./RowTable";
import MonedaSelector from "../MonedaSelector";
import TipoTransSelector from "../TipoTransSelector";
import NombreClienSelector from "../NombreClienSelector";
import CodClienSelector from "../CodClienSelector";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
  dataTableTransferencias: ITransferencia[];
  hasFilterAdvanced?: boolean;
}

export const TableMainTransferencias = ({
  dataTableTransferencias,
  hasFilterAdvanced = true,
}: Props) => {
  const {
    openModalFilter,
    handleCloseModalFilter,
    handleOpenModalFilter,
    toggleSelectAllRows,
    selectRow,
  } = useTableMainTransferencias();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTableTransferencias,
    estimateSize: 82,
  });

  return (
    <div className="p-4 lg:p-0 mt-5">
      <CustomTableContainer
        data={dataTableTransferencias}
        parentRef={parentRef}
      >
        <CustomTableHead>
          <TableRow>
            <CustomTableCell align="center" sx={{ width: "120px" }}>
              {hasFilterAdvanced && (
                <div className="flex items-center gap-x-[10px] justify-center">
                  <CustomCheckbox
                    onChange={() =>
                      toggleSelectAllRows(dataTableTransferencias)
                    }
                    checked={dataTableTransferencias.some((item) =>
                      selectRow.includes(item)
                    )}
                  />
                </div>
              )}
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "120px" }}>
              N° Transacción
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "120px" }}>
              <CodClienSelector />
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "150px" }}>
              Tipo Doc
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "158px" }}>
              Banco
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "150px" }}>
              <NombreClienSelector />
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "140px" }}>
              Fecha y Hora
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "100px" }}>
              <MonedaSelector />
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "140px" }}>
              Nro. Operación
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "180px" }}>
              Estado
            </CustomTableCell>
            <CustomTableCell align="center" sx={{ width: "140px" }}>
              <TipoTransSelector />
            </CustomTableCell>
          </TableRow>
        </CustomTableHead>
        <CustomTableBody virtualizer={virtualizer}>
          {virtualizer.getVirtualItems().map((virtualRow, index) => {
            const row = dataTableTransferencias[virtualRow.index];
            return (
              <RowTableTransferencia
                key={row.idTransaccion}
                data={row}
                rowVirtualizer={virtualizer}
                virtualRow={virtualRow}
              />
            );
          })}
        </CustomTableBody>
      </CustomTableContainer>
    </div>
  );
};
