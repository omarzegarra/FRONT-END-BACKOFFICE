import { SearchIcon } from "@global/icons"
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { useFilterBoxPlanCuentas } from "./usFilterBoxPlanCuentas"
import { ButtonMenu, ButtonMenuOption } from "@ui/Atoms/ButtonMenu/ButtonMenu"
import { PlanCuentasReportFormat } from "../../interface/planCuentas.interface"
import { ModalDescargarReporte } from "../modal-descargar-reporte/ModalDescargarReporte"
import { ModalPreviewReportAccounting } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/ModalPreviewReportAccounting"
import { CustomModal } from "@ui/CustomModal/CustomModal"
import { LibroDiarioPreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/LibroDiarioPreview"

export const FilterBoxPlanCuentas = () => {

    const {
        handleSubmit,
        control,
        isValid,

        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,

        zonasList,
        isFetchingZonas,

        tipoCuenta,

        handleClean,

        downloadTipoReport,
        downloadSaldosMensualesReport,
        downloadSaldoCeroReport,
        downloadResumenCuentaMayorReport,
        downloadPlanCuentasReport,
        downloadEstructuraJerarquicaReport,
        downloadEstadoReport,
        downloadComparativoCierreReport,

        handleDescargarPdf,
        handleDescargarExcel,

        descargarReporteModal,
        formatoDescarga,
        handleConfirmarDescarga,

        previewModal,
        previewContext,
        handleVistaPrevia,

        downloadLibroDiarioReport
    } = useFilterBoxPlanCuentas();

    const REPORT_FORMAT_OPTIONS: ButtonMenuOption<PlanCuentasReportFormat>[] = [
        { label: "PDF", value: "pdf" },
        { label: "Excel", value: "excel" }
    ];

    return(
        <div className="bg-white w-full">

            <ModalDescargarReporte
                isOpen={ descargarReporteModal.open }
                onClose={ descargarReporteModal.closeModal }
                formato={formatoDescarga}
                onConfirm={ handleConfirmarDescarga }
                onVistaPrevia={ handleVistaPrevia }
            />

            <CustomModal
                open={ previewModal.open }
                onClose={ previewModal.closeModal }
                width="1350px"
            >
                <LibroDiarioPreview context={ previewContext }/>
            </CustomModal>

            <form onSubmit={ handleSubmit } className="px-4 py-6">
                <div className="grid grid-cols-12 gap-4 items-start">

                    <div className="col-span-12 lg:col-span-3">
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

                    <div className="col-span-12 lg:col-span-3">
                        <CustomInput
                            name={ 'cuenta' }
                            hasValidation
                            label="Buscar una cuenta"
                            control={ control }
                            width="100%"
                            placeholder="Buscar por nombre o código"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-1">
                        <CustomSelectForms
                            name={ 'zona' }
                            label="Zona"
                            control={ control }
                            options={ zonasList }
                            isLoading={ isFetchingZonas }
                            width="100%"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-1">
                        <CustomSelectForms
                            name={ 'tipo' }
                            label="Tipo"
                            control={ control }
                            options={ tipoCuenta }
                            width="100%"
                            variant="secondary"
                        />
                    </div>
                    <div className="col-span-12 lg:col-span-4 flex gap-4 pt-6">
                        <button className="w-full h-12 btn-white-blue" type="button" onClick={ handleClean }>
                            Limpiar
                        </button>
                        <button className="w-full h-12 btn-blue" disabled={ !isValid } type="submit">
                            {/* <SearchIcon className="text-white text-[17px]"/> */}
                            <span className="block">Buscar</span>
                        </button>
                    </div>
                    
                </div>

                <div className="mt-2 flex flex-wrap justify-end gap-4">
                    <div className="w-full sm:w-[220px]">
                        <button className="w-full h-12 btn-white-blue" disabled={ !isValid } type="button" onClick={ handleDescargarPdf }>
                            Descargar PDF
                        </button>
                    </div>

                    <div className="w-full sm:w-[220px]">
                        <button className="w-full h-12 btn-blue" disabled={ !isValid } type="button" onClick={ handleDescargarExcel }>
                            Descargar Excel
                        </button>
                    </div>

                </div>

                {/* <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                    <div className="flex flex-wrap justify-end gap-3">
                        <ButtonMenu
                            label="Tipo de cuenta"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadTipoReport(format)}
                        />

                        <ButtonMenu
                            label="Resumen Cuenta Mayor"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadResumenCuentaMayorReport(format)}
                        />

                        <ButtonMenu
                            label="Plan de cuentas"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadPlanCuentasReport(format)}
                        />

                        <ButtonMenu
                            label="Estructura Jerárquica"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadEstructuraJerarquicaReport(format)}
                        />

                        <ButtonMenu
                            label="Cuentas por estado"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadEstadoReport(format)}
                        />

                        <ButtonMenu
                            label="Saldos Cero"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadSaldoCeroReport(format)}
                        />

                        <ButtonMenu
                            label="Saldos mensuales"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadSaldosMensualesReport(format)}
                        />

                        <ButtonMenu
                            label="Comparativo cierre"
                            options={REPORT_FORMAT_OPTIONS}
                            disabled={!isValid}
                            onSelect={(format) => downloadComparativoCierreReport(format)}
                        />

                    </div>
                </div> */}
            </form>
        </div>
    );
};