'use client';

import { CircularProgress } from '@mui/material';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ClienteSearchAutocomplete } from './ClienteSearchAutocomplete';
import { PatrimonioModeloAutocomplete } from './PatrimonioModeloAutocomplete';
import { useCrearPatrim } from '../hooks/useCrearPatrim';
import { PatrimonioTable } from './PatrimonioTable';

export const CrearPatrimContainer = () => {
    const {
        control,
        handleSubmit,
        handleLimpiar,
        errors,
        isValid,
        periodos,
        patrimonioOpciones,
        clientes,
        loadingClientes,
        loadingSunat,
        isSaving,
        feedback,
        closeFeedback,
        patrimonios,
        loadingPatrimonios,
        sabError,
    } = useCrearPatrim();

    return (
        <div className="w-full min-h-screen bg-[#F3F3FA]">

            {/* Overlay de carga */}
            {isSaving && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
                    <CircularProgress sx={{ color: '#1164E7' }} size={56} />
                    <p className="text-white mt-4 font-medium text-lg">Creando patrimonio...</p>
                </div>
            )}

            {/* Modal de feedback (éxito / error) */}
            {feedback && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white rounded-[10px] shadow-xl p-8 max-w-md w-full mx-4 flex flex-col items-center gap-4">
                        <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold ${
                                feedback.type === 'success'
                                    ? 'bg-green-100 text-green-600'
                                    : 'bg-red-50 text-red-500'
                            }`}
                        >
                            {feedback.type === 'success' ? '✓' : '✕'}
                        </div>
                        <h3
                            className={`text-xl font-bold ${
                                feedback.type === 'success' ? 'text-[#14205B]' : 'text-red-600'
                            }`}
                        >
                            {feedback.type === 'success' ? '¡Registro exitoso!' : 'Error'}
                        </h3>
                        <p className="text-gray-500 text-center text-sm">{feedback.message}</p>
                        <button
                            onClick={closeFeedback}
                            className="w-full h-12 btn-blue mt-2"
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}

            <div className="w-full p-6">

                {/* Encabezado de página */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-[#14205B]">
                        Creación de Patrimonio
                    </h1>
                    <p className="text-gray-200 text-sm mt-1">
                        Complete los datos para registrar un nuevo patrimonio
                    </p>
                </div>

                {/* Tarjeta principal del formulario */}
                <div className="bg-white rounded-[10px] shadow-sm border border-[#E8E9EF]">

                    {/* Barra superior de color con título de sección */}
                    <div className="bg-[#14205B] rounded-t-[10px] px-8 py-4 flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-[#1164E7] rounded-full" />
                        <h2 className="text-white font-semibold text-base tracking-wide">
                            Datos del Patrimonio
                        </h2>
                    </div>

                    {/* Cuerpo del formulario */}
                    <div className="p-8">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                            {/* Sección de campos */}
                            <div className="bg-[#F8F9FA] rounded-lg p-6 border border-[#E8E9EF] flex flex-col gap-6">

                                {/* Fila 1 — RUC (fijo 200px) + Nombre de Patrimonio (expansivo) */}
                                <div className="flex flex-col sm:flex-row gap-6">

                                    {/* RUC — solo números, máx 11 */}
                                    <div className="w-full sm:w-[210px] shrink-0">
                                        <CustomInput
                                            name="ruc"
                                            label="RUC"
                                            control={control}
                                            width="100%"
                                            placeholder="Ej: 20379806768"
                                            variant="secondary"
                                            type="number"
                                            maxLength={11}
                                            isLoading={loadingSunat}
                                            errorMessage={errors.ruc?.message}
                                            hasValidation
                                        />
                                    </div>

                                    {/* Nombre de Patrimonio — ocupa el resto */}
                                    <div className="flex-1 min-w-0">
                                        <CustomInput
                                            name="nombrePatrimonio"
                                            label="Nombre de Patrimonio"
                                            control={control}
                                            width="100%"
                                            placeholder="Se completa automáticamente al ingresar RUC"
                                            variant="secondary"
                                            hasValidation
                                            errorMessage={errors.nombrePatrimonio?.message}
                                            disabled
                                        />
                                    </div>

                                </div>

                                {/* Fila 2 — Periodo (compacto) + Patrimonio Modelo + Código de Cliente (expansivo) */}
                                <div className="flex flex-col sm:flex-row gap-6">

                                    {/* Periodo — ancho fijo pequeño */}
                                    <div className="w-full sm:w-[220px] shrink-0">
                                        <CustomSelectForms
                                            name="periodo"
                                            label="Periodo"
                                            control={control}
                                            options={periodos}
                                            width="100%"
                                            variant="secondary"
                                            containerClassName="w-full"
                                        />
                                        {errors.periodo && (
                                            <span className="text-red-100 text-xs mt-1">
                                                {errors.periodo.message}
                                            </span>
                                        )}
                                    </div>

                                    {/* Patrimonio Modelo */}
                                    <div className="w-full sm:w-[220px] shrink-0">
                                        <PatrimonioModeloAutocomplete
                                            name="patrimonioModelo"
                                            control={control}
                                            opciones={patrimonioOpciones}
                                            label="Patrimonio Modelo"
                                        />
                                    </div>

                                    {/* Código de Cliente — ocupa el resto */}
                                    <div className="flex-1 min-w-0">
                                        <ClienteSearchAutocomplete
                                            name="codigoCliente"
                                            control={control}
                                            clientes={clientes}
                                            isLoading={loadingClientes}
                                            label="Código de Cliente"
                                            errorMessage={errors.codigoCliente?.message}
                                            disabled
                                        />
                                        {sabError && (
                                            <span className="text-red-500 text-xs mt-1 block">
                                                {sabError}
                                            </span>
                                        )}
                                    </div>

                                </div>
                            </div>

                            {/* Separador */}
                            <div className="border-t border-[#E8E9EF]" />

                            {/* Botones de acción */}
                            <div className="flex flex-col sm:flex-row justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={handleLimpiar}
                                    className="w-full sm:w-[180px] h-12 btn-white-blue"
                                >
                                    Limpiar
                                </button>
                                <button
                                    type="submit"
                                    disabled={!isValid || isSaving}
                                    className="w-full sm:w-[200px] h-12 btn-blue"
                                >
                                    Guardar
                                </button>
                            </div>

                        </form>
                    </div>
                </div>

                {/* Tabla de patrimonios */}
                <PatrimonioTable patrimonios={patrimonios} loading={loadingPatrimonios} />

            </div>
        </div>
    );
};
