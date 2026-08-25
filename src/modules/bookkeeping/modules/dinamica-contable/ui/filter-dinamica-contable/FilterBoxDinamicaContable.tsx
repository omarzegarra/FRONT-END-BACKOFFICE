import { SearchIcon } from "@global/icons";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useFilterBoxDinamicaContable } from "./useFilterBoxDinamicaContable";
import { ModalNuevaTransaccion } from "../modal-nueva-transaccion/ModalNuevaTransaccion";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { ModalReplicarTransaccion } from "../modal-replicar-transaccion/ModalReplicarTransaccion";
import { ModalVerTodo } from "../moda-ver-todo/ModalVerTodo";
import { ModalAgregarTransaccion } from "../modal-agregar-transaccion/ModalAgregarTransaccion";
import { TextField } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { PdfOutlineIcon } from "@global/icons/PdfOutlineIcon";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";

// export const FilterBoxDinamicaContable = () => {

//     const {
//         handleSubmit,
//         control,
//         moneda,
//         monedaSeleccionada,
//         patrimonioList,
//         handleClean,
//         nuevaTransaccionModal,
//         replicarTransaccionModal,
//         searchPatrimonio,
//         filteredPatrimonio,
//         handleSearchPatrimonio,
//         isFetchingPatrimonios,
//         transaccionList,
//         transaccionSeleccionada,
//         isFetchingTransacciones,
//         patrimonioSeleccionado,
//         balanceSummary,
//         handleValidarCuadre,
//         isValidateCuadre,
//         canSaveConfiguration,
//         handleGuardarConfiguracion,
//         isGuardadoConfiguracion,

//         handleSelectTransaccionFromModal,
//         hasSearch,
//         verTodoModal
//     } = useFilterBoxDinamicaContable();

//     return (
//         <div className="bg-white w-full">
//             {nuevaTransaccionModal.open && (
//                 <ModalNuevaTransaccion
//                     open={nuevaTransaccionModal.open}
//                     onClose={nuevaTransaccionModal.closeModal}
//                     transaccionSeleccionada={transaccionSeleccionada}
//                     patrimonioSeleccionado={patrimonioSeleccionado}
//                     onSelectTransaccion={handleSelectTransaccionFromModal}
//                     monedaSeleccionada={monedaSeleccionada}
//                 />
//             )}

//             {replicarTransaccionModal.open && (
//                 <ModalReplicarTransaccion
//                     open={replicarTransaccionModal.open}
//                     onClose={replicarTransaccionModal.closeModal}
//                     patrimonioSeleccionado={patrimonioSeleccionado}
//                     transaccionSeleccionada={transaccionSeleccionada}
//                     monedaSeleccionada={monedaSeleccionada}
//                     patrimonioList={patrimonioList}
//                     transaccionList={transaccionList}
//                     balanceSummary={balanceSummary}
//                 />
//             )}

//             {verTodoModal.open && (
//                 <ModalVerTodo
//                     open={verTodoModal.open}
//                     onClose={verTodoModal.closeModal}
//                     patrimonioBase={patrimonioSeleccionado}
//                 />
//             )}

//             <form onSubmit={handleSubmit} className="px-4 py-6">
//                 <div className="grid grid-cols-12 gap-4 items-start">

//                     <div className="col-span-12 lg:col-span-4">

//                         <CustomSearchInput
//                             name={`patrimonio`}
//                             label="Patrimonio"
//                             control={control}
//                             width="100%"
//                             options={ searchPatrimonio.length>= 2? filteredPatrimonio: patrimonioList }
//                             onSearch={ handleSearchPatrimonio }
//                             loading={ isFetchingPatrimonios }
//                             placeholder="Digite nombre de la empresa"
//                             variant="secondary"
//                         />
//                     </div>

//                     <div className="col-span-12 lg:col-span-2">
//                         <CustomSelectForms
//                             name="moneda"
//                             label="Moneda"
//                             control={control}
//                             options={moneda}
//                             width="100%"
//                             variant="secondary"
//                             disabled={!patrimonioSeleccionado}
//                         />
//                     </div>

//                     <div className="col-span-12 lg:col-span-4">
//                         <div className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
//                             <CustomSearchInput
//                                 name="transacciones"
//                                 label="Transacciones"
//                                 control={control}
//                                 width="100%"
//                                 options={transaccionList}
//                                 loading={isFetchingTransacciones}
//                                 placeholder="Digite la transacción"
//                                 variant="secondary"
//                                 disabled={!patrimonioSeleccionado || !monedaSeleccionada}
//                             />
//                         </div>
//                     </div>

//                     <div className="col-span-12 lg:col-span-2">
//                         <div className="w-full sm:w-[180px] pt-[22px]">
//                             <button 
//                                 className="w-full h-12 btn-white-blue" 
//                                 type="button"
//                                 onClick={ verTodoModal.openModal }
//                             >
//                                 Ver Todo
//                             </button>
//                         </div>
//                     </div>

//                 </div>

//                 <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//                     <div className="flex w-full felx-col gap-4 sm:flex-row lg:w-auto">
//                         <div className="w-full sm:w-[180px]">
//                             <button 
//                                 className="w-full h-12 btn-white-blue" 
//                                 type="button"
//                                 onClick={ handleValidarCuadre }
//                                 disabled={ isValidateCuadre || !balanceSummary.show || balanceSummary.totalRules === 0 }
//                             >
//                                 { isValidateCuadre? "Validando...": "Validar cuadre" }
//                             </button>
//                         </div>
//                         <div className="w-full sm:w-[220px]">
//                             <button 
//                                 className="w-full h-12 rounded-[10px] bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-opacity-55" 
//                                 type="button"
//                                 disabled={ !canSaveConfiguration || isGuardadoConfiguracion }
//                                 onClick={ handleGuardarConfiguracion }
//                             >
//                                 { isGuardadoConfiguracion? "Guardando...": "Guardar Configuración"}
//                             </button>
//                         </div>
//                         <div className="w-full sm:w-[220px]">
//                             <button 
//                                 className="w-full h-12 btn-blue"
//                                 type="button" 
//                                 disabled={!patrimonioSeleccionado || !monedaSeleccionada || !transaccionSeleccionada}  
//                                 onClick={ replicarTransaccionModal.openModal }
//                             >
//                                 <span className="block">Replicar</span>
//                             </button>
//                         </div>
//                     </div>

//                     <div className="flex w-full flex-col gap-4 sm:flex-row lg:w-auto">
//                         <div className="w-full sm:w-[180px]">
//                             <button className="w-full h-12 btn-blue" disabled={!patrimonioSeleccionado || !monedaSeleccionada || !transaccionSeleccionada} type="submit">
//                                 <SearchIcon className="text-white text-[17px]" />
//                                 <span className="block">Buscar</span>
//                             </button>
//                         </div>

//                         <div className="w-full sm:w-[180px]">
//                             <button className="w-full h-12 btn-white-blue" type="button" onClick={handleClean} disabled={!hasSearch}>
//                                 Limpiar
//                             </button>
//                         </div>

//                         <div className="w-full sm:w-[180px]">
//                             <button
//                                 className="w-full h-12 btn-blue"
//                                 type="button"
//                                 onClick={nuevaTransaccionModal.openModal}
//                                 disabled={!patrimonioSeleccionado || !monedaSeleccionada}
//                             >
//                                 <span className="block">Agregar</span>
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//             </form>

//         </div>
//     );

// }

export const FilterBoxDinamicaContable = () => {

    const {
        handleSubmit,
        control,
        moneda,
        monedaSeleccionada,
        patrimonioList,
        handleClean,
        verTodoModal,
        agregarTransaccionModal,
        searchPatrimonio,
        filteredPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        patrimonioSeleccionado,
        hasSearch,

        transaccionList,
        filteredTransacciones,
        transaccionSeleccionada,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,
        transaccionQuery, 
        // setTransaccionQuery
        handleDownloadExcel,
        handleDownloadPdf
    } = useFilterBoxDinamicaContable();

    return (
        <div className="bg-white w-full">
            {verTodoModal.open && (
                <ModalVerTodo
                    open={verTodoModal.open}
                    onClose={verTodoModal.closeModal}
                    patrimonioBase={patrimonioSeleccionado}
                />
            )}

            {agregarTransaccionModal.open && (
                <ModalAgregarTransaccion
                    open={agregarTransaccionModal.open}
                    onClose={agregarTransaccionModal.closeModal}
                    patrimonioSeleccionado={patrimonioSeleccionado}
                    monedaSeleccionada={monedaSeleccionada}
                />
            )}

            <form onSubmit={handleSubmit} className="px-4 py-6">
                <div className="grid grid-cols-12 gap-4 items-start">

                    <div className="col-span-12 lg:col-span-4">
                        <CustomSearchInput
                            name="patrimonio"
                            label="Patrimonio"
                            control={control}
                            width="100%"
                            options={searchPatrimonio.length >= 2 ? filteredPatrimonio : patrimonioList}
                            onSearch={handleSearchPatrimonio}
                            loading={isFetchingPatrimonios}
                            placeholder="Digite nombre de la empresa"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-4">
                        <CustomInput
                            name="transacciones"
                            label="Nombre de la transacción"
                            variant="secondary"
                            control={control}
                            width="100%"
                            placeholder="Digite el nombre de la transacción"
                            maxLength={200}
                            disabled={!patrimonioSeleccionado}
                        />
                    </div>

                    {/* <div className="col-span-12 lg:col-span-2">
                        <CustomSelectForms
                            name="moneda"
                            label="Moneda"
                            control={control}
                            options={moneda}
                            width="100%"
                            variant="secondary"
                            disabled={!patrimonioSeleccionado}
                        />

                    </div> */}

                     <div className="col-span-12 lg:col-span-2 pt-[22px]">

                        <button
                            className="w-full h-12 btn-blue"
                            disabled={!patrimonioSeleccionado}
                            type="submit"
                        >
                            <SearchIcon className="text-white text-[17px]" />
                            <span className="block">Buscar</span>
                        </button>
                    </div>

                    <div className="col-span-12 lg:col-span-2 pt-[22px]">
                        <button
                            className="w-full h-12 btn-white-blue"
                            type="button"
                            onClick={handleClean}
                            disabled={!hasSearch}
                        >
                            Limpiar
                        </button>
                    </div>

                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row lg:justify-end">
                    <button
                        className="w-full sm:w-[220px] h-12 btn-white-blue"
                        type="button"
                        onClick={verTodoModal.openModal}
                    >
                        Ver Todo
                    </button>

                    <button
                        className="w-full sm:w-[220px] h-12 btn-blue"
                        type="button"
                        onClick={agregarTransaccionModal.openModal}
                        disabled={!patrimonioSeleccionado}
                    >
                        <span className="block">Agregar</span>
                    </button>
                    <button
                        type="button"
                        className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
                            ${
                            !patrimonioSeleccionado
                                ? "border-2 border-[#777EA0] text-[#777EA0] bg-[#F1F2F5] cursor-not-allowed"
                                : "border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white"
                            }`}
                        disabled={!patrimonioSeleccionado}
                        onClick={handleDownloadExcel}
                    >
                        <ExcelOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
                    </button>
                    <button
                        type="button"
                        className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
                            ${
                            !patrimonioSeleccionado
                                ? "border-2 border-[#777EA0] text-[#777EA0] bg-[#F1F2F5] cursor-not-allowed"
                                : "border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"
                            }`}
                        disabled={!patrimonioSeleccionado}
                        onClick={handleDownloadPdf}
                    >
                        <PdfOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
                    </button>
                </div>

            </form>
        </div>
    );
}