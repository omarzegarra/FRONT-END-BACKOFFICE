import { Box, Skeleton, TableRow } from "@mui/material";
import { ModalUsuariosMantenimientoFideicomiso } from "../ModalUsuariosMantenimientoFideicomiso/ModalUsuariosMantenimientoFideicomiso";
import { ModalValidadoresMantenimientoFideicomiso } from "../ModalValidadoresMantenimientoFideicomiso/ModalValidadoresMantenimientoFideicomiso";
import { ModalSubirSherPointMantenimientoFideicomiso } from "../ModalSubirShrePointMantenimientoFideicomiso/ModalSubirShrePointMantenimientoFideicomiso";
import { ModalSubirArchivoMantenimientoFideicomiso } from "../ModalSubirArchivoMantenimientoFideicomiso/ModalSubirArchivoMantenimientoFideicomiso";
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CheckBlueIcon, CloudUploadIcon, DocumentUploadIcon, UserGroupIcon } from "@global/icons";
import { MANTENIMIENTO_FIDEICOMISO_COLUMNS } from "../../const/columns.const";
import { useMantenimientoFideicomisoTable } from "./useMantenimientoFideicomisoTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

export const MantenimientoFideicomisoTable = () => {
    const {
        parentRef,
        virtualizer,
        usuariosModalMethods,
        validadoresModalMethods,
        subirSherPointModalMethods,
        subirArchivoModalMethods,
        dataTable,
        isFetchingDataTable,
        totalPages,
        totalElements,
        page,
        size,
        setUrlParams,
        idFideicomiso,
        fideicomisoCodigo,
        hasSearchedFideicomiso
    } = useMantenimientoFideicomisoTable();

    return (
        <Box>
            <ModalUsuariosMantenimientoFideicomiso
                open={usuariosModalMethods.open}
                onClose={usuariosModalMethods.closeModal}
                companyCode={idFideicomiso}
            />
            <ModalValidadoresMantenimientoFideicomiso
                open={validadoresModalMethods.open}
                onClose={validadoresModalMethods.closeModal}
                companyCode={fideicomisoCodigo}
            />
            <ModalSubirSherPointMantenimientoFideicomiso
                open={subirSherPointModalMethods.open}
                onClose={subirSherPointModalMethods.closeModal}
                companyCode={fideicomisoCodigo}
            />
            <ModalSubirArchivoMantenimientoFideicomiso
                open={subirArchivoModalMethods.open}
                onClose={subirArchivoModalMethods.closeModal}
                companyCode={fideicomisoCodigo}
            />

            {isFetchingDataTable ? (
                <Skeleton variant="rectangular" height={400} />
            ) : (
                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}
                >
                    <CustomTableHead>
                        <TableRow>
                            {MANTENIMIENTO_FIDEICOMISO_COLUMNS.map((column, i) => (
                                <CustomTableCell
                                    key={i}
                                    align="center"
                                    width="240px"
                                >
                                    {column.label}
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
    {virtualizer.getVirtualItems().map((virtualRow) => {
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
                <CustomTableCell width="240px" align="center">
                    {row.libreria?.trim()}
                </CustomTableCell>
                <CustomTableCell width="240px" align="center">
                    {row.strNombFidu}
                </CustomTableCell>
                <CustomTableCell width="240px" align="center">
                    <UserGroupIcon                                                                                                                                   
                        className={`w-5 h-5 mx-auto ${hasSearchedFideicomiso ? "cursor-pointer" : "opacity-40 cursor-not-allowed pointer-events-none"}`}
                        onClick={() => {                                                                                                                             
                            if (!hasSearchedFideicomiso) return;                                                                                                     
                            usuariosModalMethods.openModal(row.strIdFide);                                                                                           
                        }}                                                                                                                                           
                    /> 
                </CustomTableCell>
                <CustomTableCell width="240px" align="center">
                    <CheckBlueIcon                                                                                                                                   
                        className={`w-5 h-5 mx-auto ${hasSearchedFideicomiso ? "cursor-pointer" : "opacity-40 cursor-not-allowed pointer-events-none"}`}             
                        onClick={() => {                                                                                                                             
                            if (!hasSearchedFideicomiso) return;                                                                                                     
                            validadoresModalMethods.openModal(row.libreria?.trim());                                                                                 
                        }}                                                                                                                                           
                    />
                </CustomTableCell>
                <CustomTableCell width="240px" align="center">
                    <CloudUploadIcon                                                                                                                                 
                        className={`w-5 h-5 mx-auto ${hasSearchedFideicomiso ? "cursor-pointer" : "opacity-40 cursor-not-allowed pointer-events-none"}`}             
                        onClick={() => {                                                                                                                             
                            if (!hasSearchedFideicomiso) return;                                                                                                     
                            subirSherPointModalMethods.openModal("");                                                                                                
                        }}                                                                                                                                           
                    /> 
                </CustomTableCell>
                <CustomTableCell width="240px" align="center">
                    <DocumentUploadIcon                                                                                                                              
                        className={`w-5 h-5 mx-auto ${hasSearchedFideicomiso ? "cursor-pointer" : "opacity-40 cursor-not-allowed pointer-events-none"}`}             
                        onClick={() => {                                                                                                                             
                            if (!hasSearchedFideicomiso) return;                                                                                                     
                            subirArchivoModalMethods.openModal("");                                                                                                  
                        }}
                    />
                </CustomTableCell>
            </TableRow>
        );
    })}
</CustomTableBody>
                </CustomTableContainer>
            )}

            <div className="mt-[25px] mb-3 flex justify-between w-full">
                {isFetchingDataTable ? (
                    <Skeleton variant="rectangular" height={50} className="w-full" />
                ) : (
                    <>
                        <TotalElementSelect
                            totalElement={totalElements}
                            setUrlParams={setUrlParams}
                            lastOpntion={totalElements}
                            size={size}
                        />
                        <PaginationTable
                            totalPages={totalPages}
                            setUrlParams={setUrlParams}
                            pageParams={page}
                        />
                    </>
                )}
            </div>
        </Box>
    );
};