import { SearchIcon } from "@global/icons"
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { useFilterBoxMovimientosContables } from "./useFilterBoxMovimientosContables"
import { ModalEjecutarMotorContable } from "../modal-ejecutar-motor-contable/ModalEjecutarMotorContable"
import { ModalRegistrarMovimientoContable } from "../modal-registrar-movimiento-contable/ModalRegistrarMovimientoContable"
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation"
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon"
import { PdfOutlineIcon } from "@global/icons/PdfOutlineIcon"

export const FilterBoxMovimientosContables = () => {

    const {
        handleSubmit,
        control,
        isValid,

        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        patrimonioSeleccionado,

        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,

        anio,
        mes,
        dias,
        transacciones,

        handleClean,
        hasSearched,

        openMotorContable,
        handleOpenMotorContable,
        handleCloseMotorContable,

        openRegistrarMovimientoContable,
        handleOpenRegistrarMovimientoContable,
        handleCloseRegistrarMovimientoContable,
        confirmModal,
        handleConfirmarMotorContable,

        anioSeleccionado,
        mesSeleccionado,
        canExecuteMotorContable,
        periodoMotorContable,
        isExecutingSync,
        handleDownloadExcel,
        handleDownloadPdf
    } = useFilterBoxMovimientosContables();

    return (
        <div className="bg-white w-full">
            <form onSubmit={ handleSubmit } className="px-4 py-6">
                <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-12 lg:col-span-4">
                        <CustomSearchInput
                            name={ 'patrimonio' }
                            label="Patrimonio"
                            control={ control }
                            width="100%"
                            options={ searchPatrimonio.length >= 2? filteredPatrimonio: patrimonioList }
                            onSearch={ handleSearchPatrimonio }
                            loading={ isFetchingPatrimonios }
                            placeholder="Digite nombre de la empresa"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-1">
                        <CustomSelectForms
                            name={ 'anio' }
                            label="Año"
                            control={ control }
                            options={ anio }
                            width="100%"
                            variant="secondary"
                            disabled={ !patrimonioSeleccionado }
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-1">
                        <CustomSelectForms
                            name={ 'mes' }
                            label="Mes"
                            control={ control }
                            options={ mes }
                            width="100%"
                            variant="secondary"
                            disabled={ !patrimonioSeleccionado }
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-1">
                        <CustomSelectForms
                            name={'dia'}
                            label="Día"
                            control={control}
                            options={dias}
                            width="100%"
                            variant="secondary"
                            disabled={!mesSeleccionado}
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-3">
                        <CustomInput
                            name={ 'comprobante' }
                            hasValidation
                            label="Referencia"
                            control={ control }
                            width="100%"
                            placeholder="Ingrese la referencia"
                            variant="secondary"
                            disabled={ !patrimonioSeleccionado }
                        />
                    </div>

                    {/* <div className="col-span-12 lg:col-span-3">
                        <CustomSearchInput
                            name="transacciones"
                            label="Transacciones"
                            control={control}
                            width="100%"
                            options={transaccionList}
                            loading={isFetchingTransacciones}
                            placeholder="Digite la transacción"
                            variant="secondary"
                            disabled={!patrimonioSeleccionado}
                        />
                    </div> */}
                </div>
                <div className="mt-6 flex flex-wrap justify-end gap-4">
                    <div className="w-full sm:w-[180px]">
                        <button className="w-full h-12 btn-blue" disabled={ !patrimonioSeleccionado } type="submit">
                            <SearchIcon className="text-white text-[17px]"/>
                            <span className="block">Buscar</span>
                        </button>
                    </div>

                    <div className="w-full sm:w-[180px]">
                        <button className="w-full h-12 btn-white-blue" type="button" onClick={ handleClean } disabled={ !hasSearched }>
                            Limpiar
                        </button>
                    </div>

                    <div className="w-full sm:w-[180px]">
                        <button className="w-full h-12 btn-white-blue" type="button" onClick={ handleOpenRegistrarMovimientoContable } disabled={ !patrimonioSeleccionado }>
                            Registrar Movimiento Contable
                        </button>
                    </div>

                    <div className="w-full sm:w-[180px]">
                        <button
                            className="w-full h-12 btn-blue"
                            type="button"
                            onClick={ handleOpenMotorContable }
                            disabled={ !canExecuteMotorContable || isExecutingSync }
                        >
                            { isExecutingSync ? "Ejecutando..." : "Transferir Asiento Diario" }
                        </button>
                    </div>

                    <div className="w-full sm:w-[90px]">
                        <button
                            type="button"
                            // className="w-full h-12 btn-white-blue"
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
                    </div>

                    <div className="w-full sm:w-[90px]">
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
                </div>
            </form>

            <ModalEjecutarMotorContable
                open={ openMotorContable }
                onClose={ handleCloseMotorContable }
                patrimonio={ patrimonioSeleccionado }
            />

            <ModalRegistrarMovimientoContable
                open={ openRegistrarMovimientoContable }
                onClose={ handleCloseRegistrarMovimientoContable }
                patrimonio={ patrimonioSeleccionado }
            />

            {/* <ModalEditarMovimientoContable
                open={ openEditarMovimientoContable }
                onClose={ handleCloseEditarMovimientoContable }
                patrimonio={ patrimonioSeleccionado }
            /> */}

            <CustomModalConfirmation
                onClose={ confirmModal.closeModal }
                open={ confirmModal.open }
                onConfirm={ handleConfirmarMotorContable }
                title="Ejecutar Motor Contable"
                content={`¿Está seguro que desea ejecutar el motor contable? Se ejecutará para el periodo ${periodoMotorContable}`}
                question=""
            />

        </div>
    )
}