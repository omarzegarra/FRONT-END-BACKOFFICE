import { Box, Skeleton, TableRow, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TIPOSERVICIO_FIDEICOMISO_COLUMNS } from "../../const/columns.const";
import { useTipoServicioFideicomisoTable } from "./useTipoServicioFideicomisoTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CheckBlueIcon, DocumentUploadIcon, PencilEditIcon } from "@global/icons";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { ToggleSwitchIcon } from "@global/icons/ToggleSwitchIcon";
import { ModalNuevoTipoServicio } from "../ModalNuevoTipoServicio/ModalNuevoTipoServicio";

export const TipoServicioFideicomisoTable = () => {
    
    const {
        parentRef,
        virtualizer,
        dataTable,
        isFetchingDataTable,
        handleToggleEstado,
        editModal,
        editData,
        handleEdit,
        handleCloseEdit
    } = useTipoServicioFideicomisoTable();

    return (
        <Box>
            <ModalNuevoTipoServicio
                open={editModal.open}
                onClose={handleCloseEdit}
                editData={editData}
            />
            { isFetchingDataTable? (
                <Skeleton variant="rectangular" height={400}/>
            ): (
                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}
                >
                    <CustomTableHead>
                        <TableRow>
                            { TIPOSERVICIO_FIDEICOMISO_COLUMNS.map((column, i) => (
                                <CustomTableCell
                                    key={column.key}
                                    align="center"
                                    width="240px"
                                >
                                    { column.label }
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>
                    <CustomTableBody virtualizer={virtualizer}>
                        { virtualizer.getVirtualItems().map((virtualRow) => {
                            const row = dataTable[virtualRow.index];
                            return (
                                <TableRow
                                    data-index={virtualRow.index}
                                    key={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                    style={{
                                        transform: `translateY(${virtualRow.start}px)`,
                                        position: 'absolute',
                                        width: '100%',
                                        display: 'table',
                                        tableLayout: 'fixed',
                                        backgroundColor: '#FFF',
                                    }}
                                >
                                    <CustomTableCell width='240px' align='center'>
                                        {row.id}
                                    </CustomTableCell>
                                    <CustomTableCell width='240px' align='center'>
                                        {row.nombre}
                                    </CustomTableCell>
                                    <CustomTableCell width='240px' align='center'>
                                        <ToggleSwitchIcon
                                            active={row.estado === 1}
                                            onToggle={() => handleToggleEstado(row)}
                                            className="w-10 h-5 cursor-pointer mx-auto"
                                        />
                                    </CustomTableCell>
                                    <CustomTableCell width='240px' align='center'>
                                        <div className="flex items-center justify-center gap-6 w-fit mx-auto">
                                            <PencilEditIcon
                                                className="w-5 h-5 cursor-pointer mx-auto"
                                                onClick={() => handleEdit(row)}
                                            />
                                            {/* <TrashIcon
                                                className="w-5 h-5 cursor-pointer mx-auto"
                                                // onClick={() => subirArchivoModalMethods.openModal("")}
                                            /> */}
                                        </div>
                                    </CustomTableCell>
                                </TableRow>
                            );
                        })}
                </CustomTableBody>
                </CustomTableContainer>
            )}
            
            
        </Box>
    )
}