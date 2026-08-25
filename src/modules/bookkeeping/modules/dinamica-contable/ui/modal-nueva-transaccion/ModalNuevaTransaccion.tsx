import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalNuevaTransaccion } from "./useModalNuevaTransaccion";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { AddSquareIcon, CancelCircleIcon } from "@global/icons";
import { useCuentaContableRow } from "../../hooks/useCuentaContableRow";
import { useBancoRow } from "../../hooks/useBancoRow";
import { Control } from "react-hook-form";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";

// interface ICuentaRowProps {
//     prefix: 'debe' | 'haber';
//     index: number;
//     onRemove: () => void;
//     canRemove: boolean;
//     patrimonio: string;
//     control: Control<any>;
// }

// const CuentaRow = ({
//     prefix,
//     index,
//     onRemove,
//     canRemove,
//     patrimonio,
//     control,
// }: ICuentaRowProps) => {

//     const {
//         cuentaContableList,
//         filteredCuentaContable,
//         searchCuentaContable,
//         handleSearchCuentaContable,
//         isFetchingCuentasContables,
//     } = useCuentaContableRow(patrimonio);

//     const {
//         bancoList,
//         filteredBanco,
//         searchBanco,
//         handleSearchBanco,
//         isFetchingBancos,
//     } = useBancoRow(patrimonio);

//     return (
//         <div className="flex flex-col gap-3 p-3 border border-gray-100 rounded-lg bg-white">

//             <div className="flex items-center justify-between">
//                 <span className="text-xs font-medium text-gray-400">
//                     Cuenta #{ index + 1 }
//                 </span>
//                 { canRemove && (
//                     <button
//                         type="button"
//                         onClick={ onRemove }
//                         className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1 rounded hover:bg-red-50"
//                     >
//                         <CancelCircleIcon color="#F54927" />
//                     </button>
//                 )}
//             </div>

//             <CustomSearchInput
//                 name={ `${prefix}[${index}].cuenta` as any }
//                 label="Cuenta contable"
//                 control={ control }
//                 width="100%"
//                 options={ searchCuentaContable.length >= 1 ? filteredCuentaContable : cuentaContableList }
//                 onSearch={ handleSearchCuentaContable }
//                 loading={ isFetchingCuentasContables }
//                 placeholder="Digite su número de cuenta"
//                 variant="secondary"
//             />

//             <CustomSearchInput
//                 name={ `${prefix}[${index}].banco` as any }
//                 label="Banco"
//                 control={ control }
//                 width="100%"
//                 options={ searchBanco.length >= 1 ? filteredBanco : bancoList }
//                 onSearch={ handleSearchBanco }
//                 loading={ isFetchingBancos }
//                 placeholder="Digite su banco"
//                 variant="secondary"
//             />

//         </div>
//     );
// };

// interface IModalNuevaTransaccionProps {
//     onClose?: () => void;
//     open?: boolean;
//     assetToEdit?: any;
//     transaccionSeleccionada?: string;
//     onSelectTransaccion?: (transaccion: string) => void;
//     patrimonioSeleccionado?: string;
//     monedaSeleccionada?: string;
// }

// export const ModalNuevaTransaccion = ({
//     open,
//     onClose,
//     assetToEdit,
//     transaccionSeleccionada,
//     onSelectTransaccion,
//     patrimonioSeleccionado,
//     monedaSeleccionada
// }: IModalNuevaTransaccionProps) => {

//     const {
//         handleSubmit,
//         control,
//         transaccionList,
//         filteredTransacciones,
//         searchTransaccion,
//         handleSearchTransaccion,
//         isFetchingTransacciones,
//         buildTransaccionLocalOption,
//         debeRows,
//         haberRows,
//         handleAddRow,
//         handleRemoveRow,
//     } = useModalNuevaTransaccion(
//         onClose, open, assetToEdit,
//         transaccionSeleccionada, onSelectTransaccion,
//         patrimonioSeleccionado, monedaSeleccionada
//     );

//     const transaccionLocalOption = buildTransaccionLocalOption(searchTransaccion);
//     const patrimonio = patrimonioSeleccionado ?? "";

//     return (
//         <CustomModal width="1100px" open={ open } onClose={ onClose }>
//             <form className="flex flex-col gap-4" onSubmit={ handleSubmit }>

//                 <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
//                     { assetToEdit ? "Editar transacción" : "Nueva transaccíon" }
//                 </h3>

//                 <CustomSearchInput
//                     name="transaccion"
//                     label="Transacción"
//                     control={ control }
//                     width="100%"
//                     options={
//                         searchTransaccion.length >= 2
//                             ? filteredTransacciones.length > 0
//                                 ? filteredTransacciones
//                                 : transaccionLocalOption ? [transaccionLocalOption] : []
//                             : transaccionList
//                     }
//                     onSearch={ handleSearchTransaccion }
//                     loading={ isFetchingTransacciones }
//                     placeholder="Digite la transacción"
//                     variant="secondary"
//                 />

//                 <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

//                     <div className="flex flex-col gap-3">
//                         <div className="flex items-center justify-between border-b-2 border-blue-400 pb-1">
//                             <h4 className="font-semibold text-blue-400 text-lg tracking-wide">
//                                 DEBE
//                             </h4>
//                             <span className="text-xs text-gray-400">
//                                 { debeRows.length } cuenta(s)
//                             </span>
//                         </div>

//                         { debeRows.map((_, index) => (
//                             <CuentaRow
//                                 key={ `debe-${index}` }
//                                 prefix="debe"
//                                 index={ index }
//                                 canRemove={ debeRows.length > 1 }
//                                 onRemove={ () => handleRemoveRow('debe', index) }
//                                 patrimonio={ patrimonio }
//                                 control={ control }
//                             />
//                         ))}

//                         <button
//                             type="button"
//                             onClick={ () => handleAddRow('debe') }
//                             className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-blue-300 rounded-lg text-blue-400 hover:border-blue-400 hover:bg-blue-50 transition-all text-sm font-medium"
//                         >
//                             <AddSquareIcon />
//                             Agregar cuenta
//                         </button>
//                     </div>

//                     <div className="flex flex-col gap-3">
//                         <div className="flex items-center justify-between border-b-2 border-emerald-400 pb-1">
//                             <h4 className="font-semibold text-emerald-500 text-lg tracking-wide">
//                                 HABER
//                             </h4>
//                             <span className="text-xs text-gray-400">
//                                 { haberRows.length } cuenta(s)
//                             </span>
//                         </div>

//                         { haberRows.map((_, index) => (
//                             <CuentaRow
//                                 key={ `haber-${index}` }
//                                 prefix="haber"
//                                 index={ index }
//                                 canRemove={ haberRows.length > 1 }
//                                 onRemove={ () => handleRemoveRow('haber', index) }
//                                 patrimonio={ patrimonio }
//                                 control={ control }
//                             />
//                         ))}

//                         <button
//                             type="button"
//                             onClick={ () => handleAddRow('haber') }
//                             className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-emerald-300 rounded-lg text-emerald-500 hover:border-emerald-400 hover:bg-emerald-50 transition-all text-sm font-medium"
//                         >
//                             <AddSquareIcon />
//                             Agregar cuenta
//                         </button>
//                     </div>

//                 </div>

//                 <div className="grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2">
//                     <CustomButton variant="outline" onClick={ onClose }>
//                         Cancelar
//                     </CustomButton>
//                     <CustomButton type="submit">
//                         { assetToEdit ? "Guardar cambios" : "Registrar" }
//                     </CustomButton>
//                 </div>

//             </form>
//         </CustomModal>
//     );
// };

interface ICuentaRowProps {
    prefix: 'debe' | 'haber';
    index: number;
    onRemove: () => void;
    canRemove: boolean;
    patrimonio: string;
    control: Control<any>;
}

const CuentaRow = ({ prefix, index, onRemove, canRemove, patrimonio, control }: ICuentaRowProps) => {
    const {
        cuentaContableList, filteredCuentaContable,
        searchCuentaContable, handleSearchCuentaContable, isFetchingCuentasContables,
    } = useCuentaContableRow(patrimonio);

    const {
        bancoList, filteredBanco,
        searchBanco, handleSearchBanco, isFetchingBancos,
    } = useBancoRow(patrimonio);

    return (
        <div className="flex flex-col gap-3 p-3 border border-gray-100 rounded-lg bg-white">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-400">Cuenta #{index + 1}</span>
                {canRemove && (
                    <button
                        type="button"
                        onClick={onRemove}
                        className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1 rounded hover:bg-red-50"
                    >
                        <CancelCircleIcon color="#F54927" />
                    </button>
                )}
            </div>
            <CustomSearchInput
                name={`${prefix}[${index}].cuenta` as any}
                label="Cuenta contable"
                control={control}
                width="100%"
                // options={searchCuentaContable.length >= 1 ? filteredCuentaContable : cuentaContableList}
                options={searchCuentaContable.length >= 2 ? filteredCuentaContable : []}
                onSearch={handleSearchCuentaContable}
                loading={isFetchingCuentasContables}
                placeholder="Digite su número de cuenta"
                variant="secondary"
            />
            <CustomSearchInput
                name={`${prefix}[${index}].banco` as any}
                label="Banco"
                control={control}
                width="100%"
                options={searchBanco.length >= 1 ? filteredBanco : bancoList}
                onSearch={handleSearchBanco}
                loading={isFetchingBancos}
                placeholder="Digite su banco"
                variant="secondary"
            />
        </div>
    );
};

interface IModalNuevaTransaccionProps {
    onClose?: () => void;
    open?: boolean;
    assetToEdit?: any;
    transaccionSeleccionada?: string;
    onSelectTransaccion?: (transaccion: string) => void;
    patrimonioSeleccionado?: string;
    monedaSeleccionada?: string;
    mode?: 'row';
    transaccionActiva?: IDinamicaTransaccionItem | null;
}

export const ModalNuevaTransaccion = ({
    open, onClose, assetToEdit,
    transaccionSeleccionada, onSelectTransaccion,
    patrimonioSeleccionado, monedaSeleccionada,
    mode, transaccionActiva,
}: IModalNuevaTransaccionProps) => {

    const {
        handleSubmit, control,
        transaccionList, filteredTransacciones,
        searchTransaccion, handleSearchTransaccion, isFetchingTransacciones,
        buildTransaccionLocalOption,
        debeRows, haberRows,
        handleAddRow, handleRemoveRow,
        isSubmitting,
    } = useModalNuevaTransaccion(
        onClose, open, assetToEdit,
        transaccionSeleccionada, onSelectTransaccion,
        patrimonioSeleccionado, monedaSeleccionada,
        mode, transaccionActiva
    );

    const transaccionLocalOption = buildTransaccionLocalOption(searchTransaccion);
    const patrimonio = patrimonioSeleccionado ?? "";

    const titulo = mode === 'row' && transaccionActiva? `Agregar reglas — ${transaccionActiva.trx} ${transaccionActiva.descripcion}`: assetToEdit ? "Editar transacción" : "Nueva transacción";

    return (
        <CustomModal width="1100px" open={open} onClose={onClose}>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    {titulo}
                </h3>

                {mode !== 'row' && (
                    <CustomSearchInput
                        name="transaccion"
                        label="Transacción"
                        control={control}
                        width="100%"
                        options={
                            searchTransaccion.length >= 2
                                ? filteredTransacciones.length > 0
                                    ? filteredTransacciones
                                    : transaccionLocalOption ? [transaccionLocalOption] : []
                                : transaccionList
                        }
                        onSearch={handleSearchTransaccion}
                        loading={isFetchingTransacciones}
                        placeholder="Digite la transacción"
                        variant="secondary"
                    />
                )}

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b-2 border-blue-400 pb-1">
                            <h4 className="font-semibold text-blue-400 text-lg tracking-wide">DEBE</h4>
                            <span className="text-xs text-gray-400">{debeRows.length} cuenta(s)</span>
                        </div>
                        {debeRows.map((_, index) => (
                            <CuentaRow
                                key={`debe-${index}`}
                                prefix="debe"
                                index={index}
                                canRemove={debeRows.length > 1}
                                onRemove={() => handleRemoveRow('debe')}
                                patrimonio={patrimonio}
                                control={control}
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() => handleAddRow('debe')}
                            className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-blue-300 rounded-lg text-blue-400 hover:border-blue-400 hover:bg-blue-50 transition-all text-sm font-medium"
                        >
                            <AddSquareIcon /> Agregar cuenta
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b-2 border-emerald-400 pb-1">
                            <h4 className="font-semibold text-emerald-500 text-lg tracking-wide">HABER</h4>
                            <span className="text-xs text-gray-400">{haberRows.length} cuenta(s)</span>
                        </div>
                        {haberRows.map((_, index) => (
                            <CuentaRow
                                key={`haber-${index}`}
                                prefix="haber"
                                index={index}
                                canRemove={haberRows.length > 1}
                                onRemove={() => handleRemoveRow('haber')}
                                patrimonio={patrimonio}
                                control={control}
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() => handleAddRow('haber')}
                            className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-emerald-300 rounded-lg text-emerald-500 hover:border-emerald-400 hover:bg-emerald-50 transition-all text-sm font-medium"
                        >
                            <AddSquareIcon /> Agregar cuenta
                        </button>
                    </div>

                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2">
                    <CustomButton variant="outline" onClick={onClose}>Cancelar</CustomButton>
                    <CustomButton type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Guardando..." : assetToEdit ? "Guardar cambios" : "Registrar"}
                    </CustomButton>
                </div>

            </form>
        </CustomModal>
    );
};