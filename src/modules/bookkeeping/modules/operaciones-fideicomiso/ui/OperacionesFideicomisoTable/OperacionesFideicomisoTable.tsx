import { FileIcon, FolderOpenIcon } from "@global/icons";
import { Box, Skeleton, TableCell, TableRow } from "@mui/material";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { OPERACIONES_FIDEICOMISO_COLUMNS } from "../../const/columns.const";
import { useOperacionesFideicomisoTable } from "./useOperacionesFideicomisoTable";
import { PdfIcon } from "@global/icons/PdfIcon";
import { AccountBalanceIcon } from "@global/icons/AccountBalanceIcon";
import { GroupIcon } from "@global/icons/GroupIcon";
import { OperacionesFideicomisoDetalleModal } from "../OperacionesFideicomisoDetalleModal/OperacionesFideicomisoDetalleModal";
import { formatDate } from "../../util/formatDate";
import { ExcelPreviewModal } from "../ExcelPreviewModal/ExcelPreviewModal";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";

export const OperacionesFideicomisoTable = () => {

    const {
        parentRef,
        isFetchingDataTable,
        handleSelectAll,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        dataTable,
        handleDetalleOperacionFideicomiso,
        modalDetalleOperacionFideicomiso,
        operacionesFideicomisoSeleccionada,
        handleVerBeneficiarios,
        modalVerBeneficiarios,
        urlBeneficiarios,
        setUrlBeneficiarios,
        handleDescargarDocumento,
        handleDescargarListaDocumentos
    } = useOperacionesFideicomisoTable();

    return (
        <Box>
            { dataTable.length === 0? (
                <TemplateReadySearch
                    title='Empieza tu búsqueda'
                    desc='Usa los filtros y presiona buscar para ver los registros contables.'
                />
            ): (
                <>
                    { isFetchingDataTable? (
                        <Skeleton
                            variant="rectangular"
                            height={400}
                        />
                    ): (
                        <CustomTableContainer
                            parentRef={parentRef}
                            data={dataTable}
                        >
                            <CustomTableHead>
                                <TableRow>
                                    <TableCell
                                        align="center"
                                        width="200px"
                                    >
                                        <CustomCheckbox
                                            checked={null}
                                            indeterminate={null}
                                            onChange={handleSelectAll}
                                        />
                                    </TableCell>
                                    { OPERACIONES_FIDEICOMISO_COLUMNS.map((column, i) => (
                                        <CustomTableCell
                                            key={column.key}
                                            align="center"
                                            width="240px"
                                        >
                                            {column.label}
                                        </CustomTableCell>
                                    ))}
                                </TableRow>
                            </CustomTableHead>
                            <CustomTableBody>
                                {dataTable.map((item, i) => (
                                    <TableRow key={item.instruccionId}>
                                        <CustomTableCell width='240px' align="center">
                                            <CustomCheckbox/>
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {formatDate(item.fechaEmision)}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {item.fideicomisoNombre}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {`${item.nombres}`}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {item.montoAprobadoFormateado}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {item.cuentaCargo}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <GroupIcon
                                                className='text-blue-400 cursor-pointer'
                                                iconColor="text-blue-400"
                                                onClick={() => handleVerBeneficiarios(item.instruccionId, i)}
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <AccountBalanceIcon
                                                className='text-blue-400 cursor-pointer'
                                                iconColor="text-blue-400"
                                                onClick={null}
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <PdfIcon
                                                className='text-blue-400 cursor-pointer'
                                                iconColor="text-blue-400"
                                                onClick={() => handleDescargarDocumento(item.validadorId)}
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <FolderOpenIcon
                                                className='text-blue-400 cursor-pointer'
                                                onClick={() => handleDescargarListaDocumentos(item.documentoList)}
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <FileIcon
                                                className='text-blue-400 cursor-pointer'
                                                onClick={() => handleDetalleOperacionFideicomiso(item)}
                                            />
                                        </CustomTableCell>
                                    </TableRow>
                                ))}
                            </CustomTableBody>
                        </CustomTableContainer>
                    )} 
                    <div className="mt-[25px] mb-3 flex justify-between w-full">
                        { isFetchingDataTable? (
                            <Skeleton
                                variant="rectangular"
                                height={50}
                                className="w.full"
                            />
                        ): (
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
                </>
            )}
            
            <OperacionesFideicomisoDetalleModal
                isOpen={ modalDetalleOperacionFideicomiso.open }
                onClose={() => { modalDetalleOperacionFideicomiso.closeModal() }}
                detalle={operacionesFideicomisoSeleccionada}
            />

            <ExcelPreviewModal
                isOpen={modalVerBeneficiarios.open}
                onClose={() => {
                    modalVerBeneficiarios.closeModal();
                    setUrlBeneficiarios(null);
                }}
                url={urlBeneficiarios}
            />

        </Box>
    )
}