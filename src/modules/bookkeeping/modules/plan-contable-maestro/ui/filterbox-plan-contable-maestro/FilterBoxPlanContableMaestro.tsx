import { AddSquareIcon, SearchIcon } from "@global/icons";
import { useFilterBoxPlanContableMaestro } from "./useFilterBoxPlanContableMaestro";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { ModalNuevaCuenta } from "../modal-nueva-cuenta-asset/ModalNuevaCuentaAsset";
import { ModalSincronizacion } from "../sincronizacion/ModalSincronizacion";
import { ModalAlineamiento } from "../alineamiento/ModalAlineamiento";
import { ModalCargaMasiva } from "../modal-carga-masiva/ModalCargaMasiva";
import { ModalReplicarCuentas } from "../modal-replicar-cuentas/ModalReplicarCuentas";
import { ModalAmarres } from "../modal-amarres/ModalAmarres";
import { PdfOutlineIcon } from "@global/icons/PdfOutlineIcon";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";

export const FilterBoxPlanContableMaestro = () => {
  const {
    control,
    handleSubmit,
    canSearch,
    handleClean,
    tipoCuentaOptions,
    estadoOptions,
    nuevaCuentaModalMethods,
    sincronizacionMethods,
    alineamientoMethods,
    replicacionMethods,
    cargaMasivaModal,
    patrimonioList,
    selectRow,
    cuentasAprobadas,
    handleOpenReplicacion,
    refreshTable,
    amarresMethods,
    handleDownloadExcel,
    handleDownloadPdf
  } = useFilterBoxPlanContableMaestro();


  return (
    <div className="bg-white w-full">

      { cargaMasivaModal.open && (
        <ModalCargaMasiva
          isOpen={ cargaMasivaModal.open }
          onClose={ cargaMasivaModal.closeModal }
        />
      ) }

      <ModalAlineamiento
        open={ alineamientoMethods.open }
        onClose={ alineamientoMethods.closeModal }
      />

        { nuevaCuentaModalMethods.open && (
            <ModalNuevaCuenta
                open={nuevaCuentaModalMethods.open}
                onClose={nuevaCuentaModalMethods.closeModal}
            />
        )}

        <ModalSincronizacion
          open={ sincronizacionMethods.modalOpen }
          onClose={ sincronizacionMethods.closeModal }
          onReset={ sincronizacionMethods.resetModal }
          step={ sincronizacionMethods.step }
          progreso={ sincronizacionMethods.progreso }
          resumen={ sincronizacionMethods.resumen }
          pendientes={ sincronizacionMethods.pendientes }
          error={ sincronizacionMethods.error }
          tipoDivergencia={ sincronizacionMethods.tipoDivergencia }
          onExtraccion={ sincronizacionMethods.handleExtraccion }
          onAnalisis={ sincronizacionMethods.handleAnalisis }
          onDecision={ sincronizacionMethods.handleDecision }
          onSugerirMasivo={ sincronizacionMethods.handleSugerirMasivo }
          onConfirmarMasivo={ sincronizacionMethods.handleConfirmarMasivo }
          onMigracion={() => sincronizacionMethods.handleMigracion(refreshTable)}
          onTipoDivergenciaChange={ sincronizacionMethods.handleTipoDivergenciaChange }
        />

        <ModalReplicarCuentas
            open={ replicacionMethods.open }
            onClose={ replicacionMethods.closeModal }
            cuentasSeleccionadas={ cuentasAprobadas }
            cantCuentas={ String(cuentasAprobadas.length) }
            patrimonioList={ patrimonioList }
            cuentasList={ [] }
        />

        <ModalAmarres
            open={ amarresMethods.open }
            onClose={ amarresMethods.closeModal }
        />

      <form onSubmit={ handleSubmit } className="px-4 py-6">

        <div className="grid grid-cols-12 gap-4 items-start">

          <div className="col-span-12 lg:col-span-4">

            <CustomInput
                name='cuenta'
                hasValidation
                label='Buscar una cuenta'
                variant='secondary'
                control={ control }
                width='100%'
                placeholder='Digite una cuenta'
            />
          </div>

          <div className="col-span-12 lg:col-span-2">
            <CustomSelectForms
              name="tipoCuenta"
              label="Tipo de cuenta"
              control={ control }
              options={ tipoCuentaOptions }
              width="100%"
              variant="secondary"
            />
          </div>

          <div className="col-span-12 lg:col-span-2">
            <CustomSelectForms
              name="estadoCuenta"
              label="Estado"
              control={ control }
              options={ estadoOptions }
              width="100%"
              variant="secondary"
            />
          </div>

          <div className="col-span-6 lg:col-span-2 mt-[24px]">
              <button
                  className="w-full h-12 btn-blue"
                  disabled={ !canSearch }
                  type="submit"
              >
                  <SearchIcon className='text-white text-[17px]' />
                  <span className='block'>Buscar</span>
              </button>
          </div>

          <div className="col-span-6 lg:col-span-2 mt-[24px]">
            <button
              className="w-full h-12 btn-white-blue"
              type="button"
              onClick={ handleClean }
            >
              Limpiar
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-4">

          <button
              type="button"
              className="h-12 w-[220px] flex items-center justify-center gap-2 rounded-xl btn-white-blue"
              onClick={ amarresMethods.openModal }
            >
              <span className="font-medium">Ver Amarres</span>
            </button>

            <button
              type="button"
              className="h-12 w-[220px] flex items-center justify-center gap-2 rounded-xl btn-blue"
              onClick={ sincronizacionMethods.openModal }
            >
              <span className="font-medium">Sincronización</span>
            </button>

            <button
              type="button"
              disabled={ selectRow.length === 0 }
              className="h-12 w-[220px] flex items-center justify-center gap-2 rounded-xl btn-blue"
              onClick={ handleOpenReplicacion }
            >
              <span className="font-medium">Replicación</span>
            </button>

            <button
                type="button"
                className="h-12 w-[220px] flex items-center justify-center gap-2 rounded-xl btn-white-blue"
                onClick={ nuevaCuentaModalMethods.openModal }
            >
              <span className="font-medium">Nueva Cuenta</span>
            </button>

            <button
                type="button"
                className="h-12 w-[220px] flex items-center justify-center gap-2 rounded-xl btn-white-blue"
                onClick={ cargaMasivaModal.openModal }
            >
              <span className="font-medium">Carga Masiva</span>
            </button>

            <button
              type="button"
              className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
                ${"border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white"}`}
              onClick={ handleDownloadExcel }
            >
              <ExcelOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
            </button>

            <button
              type="button"
              className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
                ${"border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"}`}
              onClick={ handleDownloadPdf }
            >
              <PdfOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
            </button>

        </div>

      </form>
    </div>
  );
};