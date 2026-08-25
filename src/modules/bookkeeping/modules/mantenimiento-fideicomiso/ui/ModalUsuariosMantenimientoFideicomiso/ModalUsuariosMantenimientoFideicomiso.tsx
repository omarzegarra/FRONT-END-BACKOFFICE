import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalUsuariosMantenimientoFideicomiso } from './useModalUsuariosMantenimientoFideicomiso';
import { SearchField } from 'modules/bookkeeping/modules/preficha/ui/SearchField/SearchField';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ORDEN_VALIDADOR } from 'modules/bookkeeping/modules/preficha/const/orden-validador.const';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { Skeleton, TableRow } from '@mui/material';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { TrashIcon } from '@global/icons';
import { USUARIOS_PARTICIPE_COLUMNS } from '../../const/columns.const';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';

interface IModalUsuariosMantenimientoFideicomisoProps {
    onClose?: () => void;
    open?: boolean;
    companyCode?: number;
}

export const ModalUsuariosMantenimientoFideicomiso = ({
    open,
    onClose,
    companyCode
}: IModalUsuariosMantenimientoFideicomisoProps) => {

    const {
        control,
        handleSubmit,
        searchUsuario,
        filteredUsuario,
        usuarioList,
        handleSearchUsuario,
        isFetchingUsuario,
        searchRol,
        filteredRol,
        rolList,
        handleSearchRol,
        isFetchingRol,
        isValid,
        isSubmitting,
        isFetchingDataTable,
        parentRef,
        virtualizer,
        dataTable,
        eliminarUsuarioParticipe
    } = useModalUsuariosMantenimientoFideicomiso(onClose, companyCode, open);

    return (
        <CustomModal
            width="1200px"
            open={open}
            onClose={onClose}
        >
            <h3 className="font-medium text-xl text-blue-400 lg:text-3xl mb-6">
                Partícipes del Fideicomiso
            </h3>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    <SearchField label="Partícipe del Fideicomiso">
                        <CustomSearchInput
                            name="usuarioParticipe"
                            control={control}
                            width="100%"
                            options={searchUsuario.length >= 2 ? filteredUsuario : usuarioList}
                            onSearch={handleSearchUsuario}
                            loading={isFetchingUsuario}
                            placeholder="Usuarios"
                        />
                    </SearchField>

                    <CustomSelectForms
                        name="ordenValidador"
                        label="Orden Validador"
                        control={control}
                        options={ORDEN_VALIDADOR}
                        width="100%" 
                        variant="secondary"
                    />

                    <SearchField label="Roles">
                        <CustomSearchInput
                            name="rol"
                            control={control}
                            width="100%"
                            options={searchRol.length >= 2 ? filteredRol : rolList}
                            onSearch={handleSearchRol}
                            loading={isFetchingRol}
                            placeholder="Rol"
                        />
                    </SearchField>
                </div>

                <div className="flex justify-end gap-4 mb-6">
                    <CustomButton
                        variant="outline"
                        onClick={onClose}
                        className="min-w-[150px]"
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        className="min-w-[150px]"
                    >
                        {isSubmitting ? "Agregando..." : "Agregar"}
                    </CustomButton>
                </div>
            </form>
            
            {isFetchingDataTable? (
                <Skeleton variant="rectangular" height={400}/>
            ): (
                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}
                >
                    <CustomTableHead>
                        <TableRow>
                            { USUARIOS_PARTICIPE_COLUMNS.map((column, i) => (
                                <CustomTableCell
                                    key={i}
                                    align='center'
                                    width='240px'
                                >
                                    { column.label }
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>
                    <CustomTableBody
                        virtualizer={virtualizer}
                    >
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
                                    <CustomTableCell width="240px" align="center">
                                        {row.intIdCliente}
                                    </CustomTableCell>
                                    <CustomTableCell width="240px" align="center">
                                        {row.strNombreCompleto?.trim()}
                                    </CustomTableCell>
                                    <CustomTableCell width="240px" align="center">
                                        {row.strNroDoc?.trim()}
                                    </CustomTableCell>
                                    <CustomTableCell width="240px" align="center">
                                        {row.strIdFides}
                                    </CustomTableCell>
                                    <CustomTableCell width="240px" align="center">
                                        {row.strOrdenValidador}
                                    </CustomTableCell>
                                    <CustomTableCell width="240px" align="center">
                                        <TrashIcon 
                                            className="text-blue-400 cursor-pointer mx-auto" 
                                            onClick={() => eliminarUsuarioParticipe(String(row.intIdCliente), row.strIdFides)}
                                        />
                                    </CustomTableCell>
                                </TableRow>
                            )
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}
        </CustomModal>
    );
};