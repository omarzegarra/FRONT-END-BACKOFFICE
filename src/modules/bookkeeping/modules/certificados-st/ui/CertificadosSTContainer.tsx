"use client";
import React, { useState } from 'react';
import { CertificadoItem } from '../interfaces/certificados.interface';
import { leerPlantillaCertificados, procesarCertificados, descargarCertificado } from '../services/certificados.service';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const CertificadosSTContainer: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'emision' | 'imagenes'>('emision');
    const [certificados, setCertificados] = useState<CertificadoItem[]>([]);
    const [archivoSeleccionado, setArchivoSeleccionado] = useState<File | null>(null);
    const [nombreArchivo, setNombreArchivo] = useState<string>('');
    const [procesando, setProcesando] = useState<boolean>(false);
    const [procesandoCertificados, setProcesandoCertificados] = useState<boolean>(false);
    const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
    const [showModalExito, setShowModalExito] = useState<boolean>(false);
    const [descargandoTodos, setDescargandoTodos] = useState<boolean>(false);

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setArchivoSeleccionado(file);
            setNombreArchivo(file.name);
        }
    };

    const handleProcesar = async () => {
        if (!archivoSeleccionado) {
            alert('Por favor, seleccione un archivo');
            return;
        }

        setProcesando(true);
        try {
            const response = await leerPlantillaCertificados(archivoSeleccionado);
            setCertificados(response.lista || []);
        } catch (error) {
            console.error('Error procesando archivo:', error);
            alert('Error al procesar el archivo');
        } finally {
            setProcesando(false);
        }
    };

    const handleProcesarCertificados = async () => {
        if (selectedRows.size === 0) {
            alert('Por favor, seleccione al menos un certificado');
            return;
        }

        const certificadosSeleccionados = certificados.filter(cert => 
            selectedRows.has(`${cert.codigoPatrimonio}-${cert.item}`)
        );
        
        setProcesandoCertificados(true);
        try {
            const response = await procesarCertificados(certificadosSeleccionados);
            
            // Actualizar los certificados con la respuesta
            if (response.lista) {
                const certificadosActualizados = certificados.map(cert => {
                    const actualizado = response.lista.find(c => 
                        c.codigoPatrimonio === cert.codigoPatrimonio && c.item === cert.item
                    );
                    return actualizado || cert;
                });
                setCertificados(certificadosActualizados);
                setSelectedRows(new Set()); // Limpiar selección
                setShowModalExito(true);
            }
        } catch (error) {
            console.error('Error procesando certificados:', error);
            alert('Error al procesar los certificados');
        } finally {
            setProcesandoCertificados(false);
        }
    };

    const handleSelectRow = (uniqueKey: string) => {
        const newSelected = new Set(selectedRows);
        if (newSelected.has(uniqueKey)) {
            newSelected.delete(uniqueKey);
        } else {
            newSelected.add(uniqueKey);
        }
        setSelectedRows(newSelected);
    };

    const handleSelectAll = () => {
        if (selectedRows.size === certificados.length) {
            // Si todos están seleccionados, deseleccionar todos
            setSelectedRows(new Set());
        } else {
            // Si no todos están seleccionados, seleccionar todos
            const allKeys = new Set(certificados.map(cert => `${cert.codigoPatrimonio}-${cert.item}`));
            setSelectedRows(allKeys);
        }
    };

    const handleDescargar = async (cert: CertificadoItem, tipo: 'atribucion' | 'retencion') => {
        // Verificar que el certificado esté procesado
        if (!cert.estado || cert.estado === '' || cert.estado === '0') {
            alert('Debe procesar el certificado primero');
            return;
        }
        
        try {
            // Construir nombre del archivo
            const tipoArchivo = tipo === 'atribucion' ? 'ATRIBUCION' : 'RETENCION';
            const nombreArchivo = `CERTIFICADO_${tipoArchivo}_${cert.rucPatrimonio}_${cert.item}.pdf`;
            
            // Usar el servicio seguro para descargar
            const blob = await descargarCertificado(
                cert.fechaEjercicio2,
                cert.codigoPatrimonio,
                nombreArchivo,
                'pdf'
            );
            
            // Crear URL del blob y forzar descarga
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = nombreArchivo;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Limpiar la URL del blob
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        } catch (error) {
            console.error('Error al descargar el certificado:', error);
            alert('Error al descargar el certificado');
        }
    };

    const handleVer = async (cert: CertificadoItem, tipo: 'atribucion' | 'retencion') => {
        // Verificar que el certificado esté procesado
        if (!cert.estado || cert.estado === '' || cert.estado === '0') {
            alert('Debe procesar el certificado primero');
            return;
        }
        
        try {
            // Construir nombre del archivo
            const tipoArchivo = tipo === 'atribucion' ? 'ATRIBUCION' : 'RETENCION';
            const nombreArchivo = `CERTIFICADO_${tipoArchivo}_${cert.rucPatrimonio}_${cert.item}.pdf`;
            
            // Usar el servicio seguro para obtener el archivo
            const blob = await descargarCertificado(
                cert.fechaEjercicio2,
                cert.codigoPatrimonio,
                nombreArchivo,
                'pdf'
            );
            
            // Crear URL temporal del blob
            const blobUrl = URL.createObjectURL(blob);
            
            // Abrir en nueva ventana
            const newWindow = window.open(blobUrl, '_blank');
            
            // Limpiar la URL del blob después de un tiempo
            if (newWindow) {
                setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
            }
        } catch (error) {
            console.error('Error al visualizar el certificado:', error);
            alert('Error al visualizar el certificado');
        }
    };

    const isCertificadoProcesado = (cert: CertificadoItem): boolean => {
        return cert.estado !== '' && cert.estado !== '0';
    };

    const tieneCertificadoRetencion = (cert: CertificadoItem): boolean => {
        return cert.importeRetenidoPatrimonio > 0;
    };

    const handleDescargarTodos = async () => {
        const certificadosProcesados = certificados.filter(cert => isCertificadoProcesado(cert));
        
        if (certificadosProcesados.length === 0) {
            alert('No hay certificados procesados para descargar');
            return;
        }

        setDescargandoTodos(true);
        try {
            const zip = new JSZip();
            
            // Crear carpetas dentro del ZIP
            const carpetaAtribucion = zip.folder('Certificados_Atribucion');
            const carpetaRetencion = zip.folder('Certificados_Retencion');

            // Descargar todos los certificados procesados
            for (const cert of certificadosProcesados) {
                try {
                    // Descargar certificado de atribución
                    const nombreAtribucion = `CERTIFICADO_ATRIBUCION_${cert.rucPatrimonio}_${cert.item}.pdf`;
                    const blobAtribucion = await descargarCertificado(
                        cert.fechaEjercicio2,
                        cert.codigoPatrimonio,
                        nombreAtribucion,
                        'pdf'
                    );
                    carpetaAtribucion?.file(nombreAtribucion, blobAtribucion);

                    // Descargar certificado de retención solo si tiene
                    if (tieneCertificadoRetencion(cert)) {
                        const nombreRetencion = `CERTIFICADO_RETENCION_${cert.rucPatrimonio}_${cert.item}.pdf`;
                        const blobRetencion = await descargarCertificado(
                            cert.fechaEjercicio2,
                            cert.codigoPatrimonio,
                            nombreRetencion,
                            'pdf'
                        );
                        carpetaRetencion?.file(nombreRetencion, blobRetencion);
                    }
                } catch (error) {
                    console.error(`Error al descargar certificado ${cert.item}:`, error);
                }
            }

            // Generar el archivo ZIP y descargarlo
            const contenidoZip = await zip.generateAsync({ type: 'blob' });
            const fecha = new Date().toISOString().split('T')[0];
            saveAs(contenidoZip, `Certificados_ST_${fecha}.zip`);
            
        } catch (error) {
            console.error('Error al generar el archivo comprimido:', error);
            alert('Error al generar el archivo comprimido');
        } finally {
            setDescargandoTodos(false);
        }
    };

    return (
        <div className='w-full space-y-6 p-6 relative'>
            {/* Loading Overlay para procesar certificados */}
            {procesandoCertificados && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className='animate-spin h-12 w-12 text-blue-600' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                        </svg>
                        <p className='text-lg font-semibold text-gray-700'>Generando Archivos...</p>
                        <p className='text-sm text-gray-500'>Por favor, espere</p>
                    </div>
                </div>
            )}
            
            {/* Modal de éxito */}
            {showModalExito && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50' onClick={() => setShowModalExito(false)}>
                    <div className='bg-white rounded-lg p-8 max-w-md mx-4 shadow-2xl' onClick={(e) => e.stopPropagation()}>
                        <div className='flex flex-col items-center space-y-4'>
                            <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center'>
                                <svg className='w-10 h-10 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-900'>¡Generación Exitosa!</h3>
                            <p className='text-gray-600 text-center'>Los archivos se generaron de manera exitosa</p>
                            <button
                                onClick={() => setShowModalExito(false)}
                                className='mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors w-full'
                            >
                                Aceptar
                            </button>
                        </div>
                    </div>
                </div>
            )}
            
            {/* Título */}
            <div className='bg-blue-600 text-white px-6 py-4 rounded-t-lg'>
                <h1 className='text-xl font-bold uppercase'>Emisión de Certificados de Atribución y Retención</h1>
            </div>

            {/* Tabs */}
            <div className='bg-white rounded-lg shadow overflow-hidden'>
                {/* Tab de Actualizar Imágenes oculto */}
                {/* <div className='flex border-b border-gray-200'>
                    <button
                        className={`px-6 py-3 font-medium ${
                            activeTab === 'emision'
                                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-600 hover:bg-gray-50'
                        }`}
                        onClick={() => setActiveTab('emision')}
                    >
                        Emisión de Certificados
                    </button>
                    <button
                        className={`px-6 py-3 font-medium ${
                            activeTab === 'imagenes'
                                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                                : 'text-gray-600 hover:bg-gray-50'
                        }`}
                        onClick={() => setActiveTab('imagenes')}
                    >
                        Actualizar Imágenes (Firmas/Logo)
                    </button>
                </div> */}

                {/* Contenido de Emisión de Certificados */}
                {activeTab === 'emision' && (
                    <div className='p-6 space-y-6'>
                        {/* Área de carga de archivo */}
                        <div className='bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6'>
                            <div className='flex items-center gap-4'>
                                <label className='text-sm font-medium text-gray-700'>
                                    Seleccione archivo correspondiente:
                                </label>
                                <div className='flex-1 flex items-center gap-4'>
                                    <input
                                        type='file'
                                        accept='.xlsx,.xls'
                                        onChange={handleFileSelect}
                                        className='hidden'
                                        id='file-upload'
                                    />
                                    <label
                                        htmlFor='file-upload'
                                        className='flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors'
                                    >
                                        <svg className='w-5 h-5 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                        </svg>
                                        <span className='text-sm text-gray-600'>
                                            {nombreArchivo || 'Seleccione Archivo'}
                                        </span>
                                    </label>
                                    <button
                                        onClick={handleProcesar}
                                        disabled={!archivoSeleccionado || procesando}
                                        className='flex items-center gap-2 px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed'
                                    >
                                        {procesando ? (
                                            <>
                                                <svg className='animate-spin h-5 w-5' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                </svg>
                                                <span>PROCESANDO...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                                                </svg>
                                                <span>PROCESAR</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Barra de acciones con contador de seleccionados */}
                        {certificados.length > 0 && (
                            <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between'>
                                <div className='text-sm font-medium text-blue-900'>
                                    {selectedRows.size} seleccionado{selectedRows.size !== 1 ? 's' : ''}
                                </div>
                                <div className='flex gap-3'>
                                    <button
                                        onClick={handleDescargarTodos}
                                        disabled={certificados.filter(cert => isCertificadoProcesado(cert)).length === 0 || descargandoTodos}
                                        className='flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed'
                                        title='Descargar todos los certificados procesados en un archivo ZIP'
                                    >
                                        {descargandoTodos ? (
                                            <>
                                                <svg className='animate-spin h-5 w-5' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                </svg>
                                                <span>Descargando...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                                </svg>
                                                <span>Descargar Todos (ZIP)</span>
                                            </>
                                        )}
                                    </button>
                                    <button
                                        onClick={handleProcesarCertificados}
                                        disabled={selectedRows.size === 0 || procesandoCertificados}
                                        className='flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed'
                                    >
                                        {procesandoCertificados ? (
                                            <>
                                                <svg className='animate-spin h-5 w-5' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                </svg>
                                                <span>PROCESANDO...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' />
                                                </svg>
                                                <span>Generar PDF</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Tabla de certificados */}
                        <div className='bg-white border border-gray-200 rounded-lg overflow-hidden'>
                            {certificados.length > 0 ? (
                                <div className='overflow-x-auto'>
                                    <table className='w-full'>
                                        <thead className='bg-gray-50 border-b border-gray-200'>
                                            <tr>
                                                <th className='px-4 py-3 text-left'>
                                                    <input
                                                        type='checkbox'
                                                        onChange={handleSelectAll}
                                                        checked={selectedRows.size > 0 && selectedRows.size === certificados.length}
                                                        ref={(input) => {
                                                            if (input) {
                                                                input.indeterminate = selectedRows.size > 0 && selectedRows.size < certificados.length;
                                                            }
                                                        }}
                                                        className='rounded border-gray-300 w-4 h-4 cursor-pointer accent-blue-600'
                                                    />
                                                </th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase'>#</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase'>Nombre Patrimonio</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase'>Nombre Contribuyente</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase'>Fecha Emisión</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase'>Estados</th>
                                                <th className='px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase'>Certificado Atribución</th>
                                                <th className='px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase'>Certificado Retención</th>
                                            </tr>
                                        </thead>
                                        <tbody className='divide-y divide-gray-200'>
                                            {certificados.map((cert) => {
                                                const uniqueKey = `${cert.codigoPatrimonio}-${cert.item}`;
                                                return (
                                                    <tr key={uniqueKey} className='hover:bg-gray-50'>
                                                        <td className='px-4 py-3'>
                                                            <input
                                                                type='checkbox'
                                                                checked={selectedRows.has(uniqueKey)}
                                                                onChange={() => handleSelectRow(uniqueKey)}
                                                                className='rounded border-gray-300'
                                                            />
                                                        </td>
                                                        <td className='px-4 py-3 text-sm text-gray-900'>{cert.item}</td>
                                                    <td className='px-4 py-3 text-sm text-gray-900'>{cert.nombrePatrimonio}</td>
                                                    <td className='px-4 py-3 text-sm text-gray-900'>{cert.nombreContribuyente}</td>
                                                    <td className='px-4 py-3 text-sm text-gray-900'>{cert.fechaEjercicio}</td>
                                                    <td className='px-4 py-3'>
                                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                            isCertificadoProcesado(cert)
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-red-100 text-red-800'
                                                        }`}>
                                                            {isCertificadoProcesado(cert) ? 'PROCESADO' : 'SIN PROCESAR'}
                                                        </span>
                                                    </td>
                                                    <td className='px-4 py-3'>
                                                        <div className='flex gap-2 justify-center'>
                                                            <button
                                                                onClick={() => handleDescargar(cert, 'atribucion')}
                                                                disabled={!isCertificadoProcesado(cert)}
                                                                className={`${
                                                                    isCertificadoProcesado(cert)
                                                                        ? 'text-blue-600 hover:text-blue-800'
                                                                        : 'text-gray-300 cursor-not-allowed'
                                                                }`}
                                                                title={isCertificadoProcesado(cert) ? 'Descargar' : 'Debe procesar primero'}
                                                            >
                                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                onClick={() => handleVer(cert, 'atribucion')}
                                                                disabled={!isCertificadoProcesado(cert)}
                                                                className={`${
                                                                    isCertificadoProcesado(cert)
                                                                        ? 'text-purple-600 hover:text-purple-800'
                                                                        : 'text-gray-300 cursor-not-allowed'
                                                                }`}
                                                                title={isCertificadoProcesado(cert) ? 'Ver' : 'Debe procesar primero'}
                                                            >
                                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className='px-4 py-3'>
                                                        <div className='flex gap-2 justify-center'>
                                                            <button
                                                                onClick={() => handleDescargar(cert, 'retencion')}
                                                                disabled={!isCertificadoProcesado(cert) || !tieneCertificadoRetencion(cert)}
                                                                className={`${
                                                                    isCertificadoProcesado(cert) && tieneCertificadoRetencion(cert)
                                                                        ? 'text-blue-600 hover:text-blue-800'
                                                                        : 'text-gray-300 cursor-not-allowed'
                                                                }`}
                                                                title={
                                                                    !isCertificadoProcesado(cert) 
                                                                        ? 'Debe procesar primero' 
                                                                        : !tieneCertificadoRetencion(cert)
                                                                        ? 'No tiene certificado de retención'
                                                                        : 'Descargar'
                                                                }
                                                            >
                                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                onClick={() => handleVer(cert, 'retencion')}
                                                                disabled={!isCertificadoProcesado(cert) || !tieneCertificadoRetencion(cert)}
                                                                className={`${
                                                                    isCertificadoProcesado(cert) && tieneCertificadoRetencion(cert)
                                                                        ? 'text-purple-600 hover:text-purple-800'
                                                                        : 'text-gray-300 cursor-not-allowed'
                                                                }`}
                                                                title={
                                                                    !isCertificadoProcesado(cert) 
                                                                        ? 'Debe procesar primero' 
                                                                        : !tieneCertificadoRetencion(cert)
                                                                        ? 'No tiene certificado de retención'
                                                                        : 'Ver'
                                                                }
                                                            >
                                                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className='flex flex-col items-center justify-center p-12 text-gray-500'>
                                    <svg className='w-16 h-16 mb-4 text-gray-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                    </svg>
                                    <p className='text-lg font-medium'>No hay certificados para mostrar</p>
                                    <p className='text-sm mt-2'>Seleccione un archivo y presione PROCESAR</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Contenido de Actualizar Imágenes - OCULTO */}
                {/* {activeTab === 'imagenes' && (
                    <div className='p-6'>
                        <div className='text-center text-gray-500 py-12'>
                            <p>Funcionalidad de actualización de imágenes en desarrollo</p>
                        </div>
                    </div>
                )} */}
            </div>
        </div>
    );
};

export default CertificadosSTContainer;
