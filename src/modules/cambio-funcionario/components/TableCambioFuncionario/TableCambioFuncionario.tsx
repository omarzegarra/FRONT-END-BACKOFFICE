import { Box, Checkbox, Skeleton, TableRow } from "@mui/material";
import { useTableCambioFuncionario } from "./useTableCambioFuncionario";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useCambioFuncionario } from "../../provider/CambioFuncionarioProvider";
import { IClienteCambioFuncionario } from "../../interfaces/cambio-funcionario.interface";

const TABLE_COLUMNS = [
  { key: "codigoCliente", label: "Cód. Cliente" },
  { key: "nombreCliente", label: "Nombre Cliente" },
  { key: "tipoCliente", label: "Tipo Cliente" },
  { key: "nombreFuncionario", label: "Funcionario Actual" },
];

export const TableCambioFuncionario = () => {
  const {
    data,
    isFetching,
    totalRegistros,
    totalPaginas,
    urlParams,
    setUrlParams,
  } = useTableCambioFuncionario();

  const { selectedClients, toggleSelectClient, toggleSelectAll, openModal } =
    useCambioFuncionario();

  const isSelected = (client: IClienteCambioFuncionario) =>
    selectedClients.some((c) => c.codigoCorporativo === client.codigoCorporativo);

  const allSelected =
    data.length > 0 && data.every((c) => isSelected(c));

  const isIndeterminate =
    selectedClients.length > 0 && !allSelected;

  return (
    <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
      <div className="flex justify-end mb-3">
        <CustomButton
          type="button"
          variant="primary"
          sizes="sm"
          disabled={selectedClients.length === 0}
          onClick={openModal}
        >
          Cambiar Funcionario ({selectedClients.length})
        </CustomButton>
      </div>

      {isFetching ? (
        <Skeleton variant="rectangular" height="400px" />
      ) : (
        <CustomTableContainer data={data} classNameTable="w-full table-fixed">
          <CustomTableHead>
            <TableRow>
              <CustomTableCell align="center" sx={{ width: "60px" }}>
                <Checkbox
                  checked={allSelected}
                  indeterminate={isIndeterminate}
                  onChange={() => toggleSelectAll(data)}
                  size="small"
                  disabled={data.length === 0}
                />
              </CustomTableCell>
              {TABLE_COLUMNS.map((col) => (
                <CustomTableCell key={col.key} align="center">
                  <span style={{ display: "block", width: "100%" }}>{col.label}</span>
                </CustomTableCell>
              ))}
            </TableRow>
          </CustomTableHead>
          <CustomTableBody>
            {data.map((client) => (
              <TableRow
                key={client.codigoCorporativo}
                selected={isSelected(client)}
                hover
                sx={{ cursor: "pointer" }}
                onClick={() => toggleSelectClient(client)}
              >
                <CustomTableCell align="center">
                  <Checkbox
                    checked={isSelected(client)}
                    size="small"
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => toggleSelectClient(client)}
                  />
                </CustomTableCell>
                <CustomTableCell align="center">{client.codigoCliente}</CustomTableCell>
                <CustomTableCell align="center">{client.nombreCliente}</CustomTableCell>
                <CustomTableCell align="center">{client.tipoCliente}</CustomTableCell>
                <CustomTableCell align="center">{client.nombreFuncionario}</CustomTableCell>
              </TableRow>
            ))}
            {data.length === 0 && (
              <TableRow>
                <CustomTableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  No se encontraron clientes. Seleccione una empresa y realice una búsqueda.
                </CustomTableCell>
              </TableRow>
            )}
          </CustomTableBody>
        </CustomTableContainer>
      )}

      <div className="mt-[25px] mb-3 flex justify-between">
        {isFetching ? (
          <Skeleton variant="rectangular" width="400px" height={48} />
        ) : (
          <TotalElementSelect
            totalElement={totalRegistros}
            setUrlParams={setUrlParams}
            size={urlParams.size}
          />
        )}
        {isFetching ? (
          <Skeleton variant="rectangular" width="400px" height={48} />
        ) : (
          <PaginationTable
            totalPages={totalPaginas}
            setUrlParams={setUrlParams}
            pageParams={urlParams.page}
          />
        )}
      </div>
    </Box>
  );
};
