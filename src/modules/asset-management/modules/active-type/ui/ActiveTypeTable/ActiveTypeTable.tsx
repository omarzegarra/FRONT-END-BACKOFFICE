import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { useActiveTypeTable } from "./useActiveTypeTable";
import { ACTIVE_TYPE_COLUMNS } from "../../const/columns.const";
import {
  AddSquareIcon,
  EyeFillIcon,
  PencilEditIcon,
  TrashIcon,
} from "@global/icons";
import { ModalRegisterActiveType } from "../ModalRegisterActiveType/ModalRegisterActiveType";
import { ModalDeleteActiveType } from "../ModalDeleteActiveType/ModalDeleteActiveType";
import { ModalDetailsActiveType } from "../ModalDetailsActiveType/ModalDetailsActiveType";

export const ActiveTypeTable = () => {
  const {
    parentRef,
    virtualizer,
    modalDelete,
    modalRegister,
    currentItem,
    handleOpenModalUpdate,
    modalDetails,
    dataTypePatrimonies,
    isFetchingTypePatrimonies,
    handleRegister,
    handleDeleteTypePatrimony,
  } = useActiveTypeTable();

  return (
    <div className="w-full space-y-4">
      <div className="bg-white w-full px-4 py-6 rounded-b-xl flex justify-end">
        <button
          className="flex items-center gap-2 btn-blue h-12 max-w-[200px] w-full"
          onClick={handleRegister}
        >
          <AddSquareIcon />
          Registro nuevo
        </button>
      </div>

      {modalRegister.open && (
        <ModalRegisterActiveType
          open={modalRegister.open}
          onClose={modalRegister.closeModal}
          data={currentItem}
        />
      )}

      <ModalDeleteActiveType
        open={modalDelete.open}
        onClose={modalDelete.closeModal}
        onConfirm={handleDeleteTypePatrimony}
      />

      <ModalDetailsActiveType
        open={modalDetails.open}
        onClose={modalDetails.closeModal}
        data={currentItem}
        onEdit={handleOpenModalUpdate}
      />

      {isFetchingTypePatrimonies ? (
        <div className="animate-pulse w-full h-52 bg-gray-100" />
      ) : (
        <CustomTableContainer
          parentRef={parentRef}
          data={virtualizer.getVirtualItems()}
        >
          <CustomTableHead>
            <TableRow>
              {ACTIVE_TYPE_COLUMNS.map((column, i) => (
                <CustomTableCell key={i} align="center" width="150px">
                  {column.label}
                </CustomTableCell>
              ))}
            </TableRow>
          </CustomTableHead>
          <CustomTableBody virtualizer={virtualizer}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const row = dataTypePatrimonies[virtualRow.index];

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
                  }}
                >
                  <CustomTableCell width="370px" align="center">
                    {row.code}
                  </CustomTableCell>
                  <CustomTableCell width="370px" align="center">
                    {row.patrimonyName}
                  </CustomTableCell>
                  <CustomTableCell width="370px" align="center">
                    {row.patrimonyDescription}
                  </CustomTableCell>
                  <CustomTableCell width="370px" align="center">
                    {row.percentageDepreciate}%
                  </CustomTableCell>
                  <CustomTableCell width="370px" align="center">
                    <div className="flex items-center gap-4 justify-center">
                      <EyeFillIcon
                        onClick={() => modalDetails.openModal(row)}
                        className="cursor-pointer"
                      />
                      <PencilEditIcon
                        onClick={() => handleOpenModalUpdate(row)}
                        className="cursor-pointer"
                      />
                      <TrashIcon
                        onClick={() => modalDelete.openModal(row)}
                        className="cursor-pointer"
                      />
                    </div>
                  </CustomTableCell>
                </TableRow>
              );
            })}
          </CustomTableBody>
        </CustomTableContainer>
      )}
    </div>
  );
};
