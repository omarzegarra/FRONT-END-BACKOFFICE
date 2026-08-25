'use client';

import React, { RefObject } from "react";
import Select from "react-select";
import { MONEDAS } from "../../const";
import { getBankLogo } from "../../const/bankLogoMap";
import ArchivoItem from "../shared/ArchivoItem";
import {
  NuevaProvisionForm,
  CuentaBancariaOption,
  OriginadorOption
} from "../../interfaces/provisiones.interface";

interface NuevaProvisionModalProps {
  show: boolean;
  isEditing: boolean;
  savingProvision: boolean;

  formData: NuevaProvisionForm;
  setFormData: React.Dispatch<React.SetStateAction<NuevaProvisionForm>>;

  cuentasBancarias: CuentaBancariaOption[];
  originadores: OriginadorOption[];
  loadingCuentas: boolean;
  loadingOriginadores: boolean;

  documentoExistente: {
    nombre: string;
    tamanio: number;
  } | null;
  setDocumentoExistente: React.Dispatch<
    React.SetStateAction<{
      nombre: string;
      tamanio: number;
    } | null>
  >;

  fileInputRef: RefObject<HTMLInputElement>;

  handleCerrarModal: () => void;
  handleGuardarProvision: () => void;
  handleChangeCuentaBancaria: (value: string) => void;

  isMonedaAutomatica: () => boolean;

  getDisplayMonto: () => string;
  handleMontoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleMontoFocus: () => void;
  handleMontoBlur: () => void;
}

const NuevaProvisionModal: React.FC<NuevaProvisionModalProps> = ({
  show,
  isEditing,
  savingProvision,
  formData,
  setFormData,
  cuentasBancarias,
  originadores,
  loadingCuentas,
  loadingOriginadores,
  documentoExistente,
  setDocumentoExistente,
  fileInputRef,
  handleCerrarModal,
  handleGuardarProvision,
  handleChangeCuentaBancaria,
  isMonedaAutomatica,
  getDisplayMonto,
  handleMontoChange,
  handleMontoFocus,
  handleMontoBlur
}) => {

  if (!show) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto'>

        <div className='flex justify-between items-center mb-6'>
          <h3 className="text-xl font-semibold text-gray-800">
            {isEditing ? "Editar Provisión" : "Nueva Provisióne"}
          </h3>
          <button
            onClick={handleCerrarModal}
            className='text-gray-400 hover:text-gray-600 p-1'
          >
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>
        </div>

        <form className='space-y-4'>

          {/* Fecha y Concepto */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Fecha de registro
              </label>
              <input
                type='date'
                className='w-full border border-gray-300 rounded-md px-3 py-2.5 bg-gray-100 cursor-not-allowed text-gray-600'
                value={formData.fechaRegistro}
                onChange={(e) => setFormData({ ...formData, fechaRegistro: e.target.value })}
                disabled
                readOnly
                required
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Concepto
              </label>
              <select
                className='w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
                value={formData.concepto}
                onChange={(e) => setFormData({ ...formData, concepto: e.target.value })}
                required
              >
                <option value=''>Digite concepto</option>
                <option value='gastos-notariales'>Provisión por gastos notariales y registrales</option>
                <option value='gastos-bancarios'>Provisión por gastos bancarios</option>
                <option value='pago-obligaciones'>Provisión para pago de obligaciones</option>
                <option value='comision-estructuracion'>Provisión por comisión de estructuración</option>
                <option value='conceptos-varios'>Provisión por conceptos varios</option>
              </select>
            </div>
          </div>

          {/* Cuenta y Originador */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Cuenta de origen
              </label>

              <Select
                options={cuentasBancarias}
                isLoading={loadingCuentas}
                placeholder={
                    loadingCuentas
                        ? "Cargando cuentas..."
                        : cuentasBancarias.length === 0
                        ? "No hay cuentas disponibles"
                        : "Seleccione una cuenta"
                }
                value={cuentasBancarias.find(
                  (c) => c.value === formData.cuentaOrigen
                ) || null}
                onChange={(selected) =>
                  handleChangeCuentaBancaria(selected ? selected.value : "")
                }
                isClearable
                menuPortalTarget={typeof window !== "undefined" ? document.body : null}
                formatOptionLabel={(option) => (
                  <div className="flex items-center gap-2">
                    <img
                      src={getBankLogo(Number(option.banco))}
                      alt="Banco"
                      className="w-5 h-5 object-contain"
                    />
                    <span>{option.label}</span>
                  </div>
                )}
                styles={{
                  control: (base) => ({
                    ...base,
                    minHeight: "42px",
                    borderRadius: "6px",
                    borderColor: "#d1d5db"
                  }),
                  menuPortal: (base) => ({
                    ...base,
                    zIndex: 9999
                  })
                }}
              />
            </div>
            {/* Originador */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Originador
              </label>

              <Select
                options={originadores}
                isLoading={loadingOriginadores}
                placeholder="Seleccione Originador"
                value={originadores.find(o => o.value === formData.originador) || null}
                onChange={(selected) =>
                  setFormData({
                    ...formData,
                    originador: selected ? selected.value : ""
                  })
                }
                isClearable
                className="react-select-container"
                classNamePrefix="react-select"
                styles={{
                  control: (base) => ({
                    ...base,
                    minHeight: "42px",
                    borderRadius: "6px",
                    borderColor: "#d1d5db"
                  }),
                  menu: (base) => ({
                    ...base,
                    zIndex: 9999
                  })
                }}
              />
            </div>
          </div>

          {/* Moneda y Monto */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Moneda
              </label>
              <select
                className={`w-full border border-gray-300 rounded-md px-3 py-2.5 ${
                  isMonedaAutomatica()
                    ? 'bg-gray-100 cursor-not-allowed text-gray-600'
                    : 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
                }`}
                value={formData.moneda}
                onChange={(e) => setFormData({ ...formData, moneda: e.target.value })}
                disabled={isMonedaAutomatica()}
                required
              >
                <option value=''>Seleccione</option>
                {MONEDAS.map((moneda) => (
                  <option key={moneda.value} value={moneda.value}>
                    {moneda.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Monto
              </label>
              <input
                type='text'
                className='w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-right'
                value={getDisplayMonto()}
                onChange={handleMontoChange}
                onFocus={handleMontoFocus}
                onBlur={handleMontoBlur}
                placeholder='0.00'
                required
              />
            </div>
          </div>

          {/* Documento */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Adjuntar documento
            </label>
            {/* DROPZONE */}
            <div className='border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors'>
              <div className='flex flex-col items-center'>
                <svg className='w-12 h-12 text-gray-400 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' />
                </svg>
                <p className='text-lg font-medium text-gray-700 mb-1'>
                    Arrastra o sube tu archivo
                </p>
                <p className='text-sm text-gray-500'>
                    Aceptamos .gif, .jpg, .png, .pdf
                </p>
                <input
                  ref={fileInputRef}
                  type='file'
                  className='hidden'
                  id='file-upload'
                  accept='.gif,.jpg,.jpeg,.png,.pdf,.doc,.docx'
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0];
                    if (!selectedFile) return;

                    setFormData({
                      ...formData,
                      archivo: selectedFile
                    });

                    e.target.value = '';
                  }}
                />

                <label
                  htmlFor='file-upload'
                  className='mt-4 cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                >
                  Seleccionar archivo
                </label>
              </div>
            </div>
            {/* ARCHIVO NUEVO */}
            {formData.archivo && (
              <ArchivoItem
                nombre={formData.archivo.name}
                tamanio={formData.archivo.size}
                onRemove={() => setFormData({ ...formData, archivo: null })}
              />
            )}
            {/* ARCHIVO EXISTENTE (modo edición) */}
            {!formData.archivo && documentoExistente && (
              <ArchivoItem
                nombre={documentoExistente.nombre}
                tamanio={documentoExistente.tamanio}
                onRemove={() => setDocumentoExistente(null)}
              />
            )}
          </div>
        </form>

        {/* Botones */}
        <div className='flex justify-end space-x-3 mt-8 pt-4 border-t border-gray-200'>
          <button
            type='button'
            onClick={handleCerrarModal}
            className='px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            disabled={savingProvision}
          >
            Cancelar
          </button>

          <button
            type='button'
            onClick={handleGuardarProvision}
            className='px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed'
            disabled={savingProvision}
          >
           {savingProvision ? (
                <div className='flex items-center'>
                    <svg className='animate-spin -ml-1 mr-2 h-4 w-4 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                        <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                        <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                    </svg>
                    {isEditing ? 'Actualizando...' : 'Guardando...'}
                </div>
                ) : (
                isEditing ? 'Actualizar' : 'Guardar'
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default NuevaProvisionModal;