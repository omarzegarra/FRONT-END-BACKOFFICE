import { Box, Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { usePrefichaFideicomisoTable } from "./usePrefichaFideicomisoTable";
import { PREFICHA_FIDEICOMISO_COLUMNS } from "../../const/columns.const";
import { EyeFillIcon, PencilEditIcon } from "@global/icons";
import { ToggleSwitchIcon } from "@global/icons/ToggleSwitchIcon";
import { ModalRolesPreCliente } from "../ModalRolesPreCliente/ModalRolesPreCliente";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { ModalNuevaPrefichaFideicomiso } from "../ModalNuevaPrefichaFideicomiso/ModalNuevaPrefichaFideicomiso";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

export const PrefichaFideicomisoTable = () => {

    const {
        parentRef,
        isFetchingDataTable,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        dataTable,
        handleEditarPrefichaFideicomiso,
        handleEliminarPrefichaFideicomiso,
        rolesModal,
        rolesData,
        loadingRoles,
        handleViewRoles,
        handleToggleEstado,

        modalEditPreficha,
        modalDeletePreficha,
        prefichaToEdit,
        prefichaToDelete,
        isDeletingPreficha,
        handleConfirmEliminarPrefichaFideicomiso
    } = usePrefichaFideicomisoTable();

    return (
        <Box>
            <ModalNuevaPrefichaFideicomiso
                open={modalEditPreficha.open}
                onClose={() => {
                    modalEditPreficha.closeModal();
                }}
                assetToEdit={prefichaToEdit}
            />

            <CustomModalConfirmation
                open={modalDeletePreficha.open}
                onClose={() => {
                    modalDeletePreficha.closeModal();
                }}
                onConfirm={handleConfirmEliminarPrefichaFideicomiso}
                title="Eliminar preficha"
                content={`Se eliminará la preficha de ${prefichaToDelete?.nombre ?? "este registro"}.`}
                question="¿Deseas continuar?"
                labelPrimary={isDeletingPreficha ? "Eliminando..." : "Eliminar"}
                labelSecundary="Cancelar"
            />
            
            <ModalRolesPreCliente
                open={rolesModal.open}
                onClose={rolesModal.closeModal}
                data={rolesData}
                loading={loadingRoles}
            />
            { dataTable.length === 0? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar para ver los registros contables."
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
                                    { PREFICHA_FIDEICOMISO_COLUMNS.map((column, i) => (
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
                            <CustomTableBody>
                                { dataTable.map((item, i) => (
                                    <TableRow key={i}>
                                        <CustomTableCell width='240px' align='center'>
                                            <span>
                                                {item.nombre}
                                            </span><br />
                                            FICHA REG.PUB.: {item.numDoc}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {item.correos}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            {item.telCel}
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <ToggleSwitchIcon
                                                active={Number(item.estado) === 2}
                                                onToggle={() => handleToggleEstado(item)}
                                                className="w-10 h-5 cursor-pointer mx-auto"
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <EyeFillIcon
                                                className="w-5 h-5 cursor-pointer mx-auto"
                                                onClick={() => handleViewRoles(item.codPer)}
                                            />
                                        </CustomTableCell>
                                        <CustomTableCell width='240px' align='center'>
                                            <div className="flex items-center justify-center gap-3">
                                                <PencilEditIcon
                                                    className='text-blue-400 cursor-pointer !w-5 !h-5'
                                                    onClick={() => handleEditarPrefichaFideicomiso(item)}
                                                />
                                                <TrashIcon
                                                    className='text-blue-400 cursor-pointer w-5 h-5'
                                                    onClick={() => handleEliminarPrefichaFideicomiso(item)}
                                                />
                                            </div>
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
        </Box>
    )

}