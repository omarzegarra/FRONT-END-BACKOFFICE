import { Box, Skeleton, TableCell, TableRow } from "@mui/material";
import { useTableConsultCartd } from "./useTableConsultCartd";
import { RowRegistrationCustomer } from "modules/customer-registration/components/RowRegistrationCustomer/RowRegistrationCustomer";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { AdvancedFilters } from "modules/customer-registration/modules/card-management/components/AdvancedFilters/AdvancedFilters";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TABLE_COLUMNS_CUSTOMER } from "modules/customer-registration/consts/table-columns";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { ModalSenDigitalSiganture } from "../ModalSenDigitalSiganture";
import { ModalEditOfficer } from "../ModalEditOfficer";
import { ModalObservationsFile } from "../ModalObservationsFile/ModalObservationsFile";
import { ICustomerDataConsultCard } from "modules/customer-registration/modules/consult-card/interface/customer-data.interface";
import { useState } from "react";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";

interface ITableConsultCartdProps {
  module: "operations-management" | "complince-management" | "card-management";
}

export const TableConsultCartd = ({ module }: ITableConsultCartdProps) => {
  const {
    dataTableCustomer,
    isFetchingDataCustomer,
    totalElements,
    totalPages,
    setUrlParams,
    size,
    page,
    advancedFilters,
    onSenDigitalSignature,
    isOpenModalParticipantSignature,
    onCloseModalParticipantSignature,
    isOpenModalOfficerSignature,
    onCloseModalOfficerSignature,
    onSendDigitalOfficerSignature,
    bodyRequest,
    modalEditOfficer,
    parentRef,
    virtualizer,
    modalFileObservations
  } = useTableConsultCartd(module);

  const {listCustomers,toggleSelectAllRows} = useConsultCard();


  return (
    <>
      {modalFileObservations.open && (
        <ModalObservationsFile
          open={modalFileObservations.open}
          onClose={modalFileObservations.closeModal}
        />
      )}
      {advancedFilters.open && module === "card-management" && (
        <AdvancedFilters
          open={advancedFilters.open}
          onClose={advancedFilters.closeModal}
        />
      )}
      {isOpenModalParticipantSignature && (
        <ModalSenDigitalSiganture
          open={isOpenModalParticipantSignature}
          onClose={onCloseModalParticipantSignature}
          titleMessage="¿Desea reenviar la firma de participantes?"
          handleSendSignature={onSenDigitalSignature}
        />
      )}
      {isOpenModalOfficerSignature && (
        <ModalSenDigitalSiganture
          open={isOpenModalOfficerSignature}
          onClose={onCloseModalOfficerSignature}
          titleMessage="¿Desea reenviar la firma de representantes?"
          handleSendSignature={onSendDigitalOfficerSignature}
        />
      )}
      {modalEditOfficer.open && module === "card-management" && (
        <ModalEditOfficer
          open={modalEditOfficer.open}
          onClose={modalEditOfficer.closeModal}
        />
      )}
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        {isFetchingDataCustomer ? (
          <Skeleton variant="rectangular" height="400px" />
        ) : (
          <CustomTableContainer
            classNameTable="w-full table-fixed"
            data={virtualizer.getVirtualItems()}
            parentRef={parentRef}
          >
            <CustomTableHead>
              <TableRow>
                {TABLE_COLUMNS_CUSTOMER.map((col) => {
                  if (col.condition && !col.condition(module, String(bodyRequest.codEmpresa))) return null;
                  return (
                    <CustomTableCell
                      key={col.key}
                      align="center"
                      sx={{
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                        overflowWrap: "break-word",
                        width: col.width,
                      }}
                    >
                      {col.content
                        ? col.content({
                            data: dataTableCustomer,
                            toggleSelectAllRows,
                            checkedValue:
                              listCustomers.length > 0
                          })
                        : (
                          <span style={{ display: "block", width: "100%" }}>
                            {col.label}
                          </span>
                        )
                      }
                    </CustomTableCell>
                  );
                })}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = dataTableCustomer[virtualRow.index];
                return (
                  <RowRegistrationCustomer
                    key={`${row.accountCode}-${row.clientName}`}
                    customer={row}
                    module={module}
                    virtualRow={virtualRow}
                    virtualizer={virtualizer}
                  />
                );
              })}
            </CustomTableBody>
          </CustomTableContainer>
        )}
        <div className="mt-[25px] mb-3 flex justify-between">
          {isFetchingDataCustomer ? (
            <Skeleton variant="rectangular" width="400px" height={48} />
          ) : (
            <TotalElementSelect
              totalElement={totalElements}
              setUrlParams={setUrlParams}
              size={size}
              lastOpntion={totalElements}
            />
          )}
          {isFetchingDataCustomer ? (
            <Skeleton variant="rectangular" width="400px" height={48} />
          ) : (
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={setUrlParams}
              pageParams={page}
            />
          )}
        </div>
      </Box>
    </>
  );
};
