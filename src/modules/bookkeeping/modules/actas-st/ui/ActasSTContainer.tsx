'use client';

import { useActasST } from '../hooks/useActasST';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

export const ActasSTContainer = () => {
    const {
        file,
        isDragging,
        inputRef,
        handleFileChange,
        handleDrop,
        handleDragOver,
        handleDragLeave,
        handleRemoveFile,
        handleProcesar,
    } = useActasST();

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>

            {/* Encabezado con título y botón Procesar */}
            <div className='flex items-center justify-between'>
                <h1 className='text-xl font-semibold'>Generación de Actas Jockey</h1>
                <CustomButton
                    type='button'
                    disabled={!file}
                    onClick={handleProcesar}
                >
                    Procesar
                </CustomButton>
            </div>

            {/* Zona de carga centrada */}
            <div className='flex flex-col items-center gap-4 w-full'>

                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => inputRef.current?.click()}
                    className={`cursor-pointer w-full max-w-lg flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl p-10 transition-colors
                        ${isDragging
                            ? 'border-[#14205B] bg-[#14205B]/5'
                            : 'border-[#D1DDF1] hover:border-[#14205B]/40 hover:bg-[#F5F8FF]'
                        }`}
                >
                    <input
                        ref={inputRef}
                        type='file'
                        accept='.xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                        className='hidden'
                        onChange={handleFileChange}
                    />

                    {/* Ícono Excel */}
                    <div className='flex items-center justify-center w-14 h-14 rounded-full bg-[#E8F0FE]'>
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-7 h-7 text-[#14205B]'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                            strokeWidth={1.5}
                        >
                            <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                d='M9 17v-6m3 6V9m3 8v-4M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z'
                            />
                        </svg>
                    </div>

                    {file ? (
                        <div className='flex flex-col items-center gap-1'>
                            <span className='text-sm font-medium text-[#14205B]'>{file.name}</span>
                            <span className='text-xs text-[#14205B]/50'>
                                {(file.size / 1024).toFixed(1)} KB
                            </span>
                        </div>
                    ) : (
                        <div className='flex flex-col items-center gap-1'>
                            <span className='text-sm font-medium text-[#14205B]'>
                                Arrastra tu archivo aquí o{' '}
                                <span className='text-[#1A56DB] underline'>búscalo</span>
                            </span>
                            <span className='text-xs text-[#14205B]/50'>
                                Formatos permitidos: .xls, .xlsx
                            </span>
                        </div>
                    )}
                </div>

                {/* Archivo seleccionado - chip */}
                {file && (
                    <div className='flex items-center justify-between w-full max-w-lg bg-[#F5F8FF] border border-[#D1DDF1] rounded-lg px-4 py-2'>
                        <div className='flex items-center gap-2 text-sm text-[#14205B]'>
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                className='w-4 h-4 text-green-600'
                                fill='none'
                                viewBox='0 0 24 24'
                                stroke='currentColor'
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                                />
                            </svg>
                            <span className='font-medium truncate max-w-[340px]'>{file.name}</span>
                        </div>
                        <button
                            type='button'
                            onClick={handleRemoveFile}
                            className='text-[#14205B]/40 hover:text-red-500 transition-colors ml-2'
                            title='Eliminar archivo'
                        >
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                className='w-4 h-4'
                                fill='none'
                                viewBox='0 0 24 24'
                                stroke='currentColor'
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    d='M6 18L18 6M6 6l12 12'
                                />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {/* Notas Importantes */}
            <div className='w-full max-w-lg mx-auto rounded-xl border border-[#BFD7F7] bg-[#EBF4FF] p-5 flex flex-col gap-4'>
                <div className='flex items-center gap-2'>
                    <span className='flex items-center justify-center w-6 h-6 rounded-full bg-[#1A56DB] text-white text-xs font-bold flex-shrink-0'>i</span>
                    <h2 className='text-base font-bold text-[#14205B]'>Notas Importantes</h2>
                </div>

                {/* Nota 1 */}
                <div className='flex gap-3'>
                    <span className='flex items-center justify-center w-6 h-6 rounded-full bg-[#1A56DB] text-white text-xs font-bold flex-shrink-0 mt-0.5'>i</span>
                    <div className='flex flex-col gap-0.5'>
                        <span className='text-sm font-bold text-[#14205B]'>Hoja Principal</span>
                        <span className='text-sm text-[#14205B]/80'>
                            El archivo Excel debe contener una hoja denominada <strong>&quot;Hoja2&quot;</strong> donde se encuentran las tablas principales para el procesamiento de datos.
                        </span>
                    </div>
                </div>

                {/* Nota 2 */}
                <div className='flex gap-3'>
                    <span className='flex items-center justify-center w-6 h-6 rounded-full bg-[#1A56DB] text-white text-xs font-bold flex-shrink-0 mt-0.5'>i</span>
                    <div className='flex flex-col gap-0.5'>
                        <span className='text-sm font-bold text-[#14205B]'>
                            Información de Remesas{' '}
                            <span className='font-normal text-[#14205B]/60 italic'>(Opcional)</span>
                        </span>
                        <span className='text-sm text-[#14205B]/80'>
                            Es necesario mantener la <strong>&quot;Hoja1&quot;</strong> que contiene la información del personal autorizado de Prosegur S.A. encargado de las remesas.
                        </span>
                    </div>
                </div>
            </div>

        </section>
    );
};
