'use client';

import { ProvisionItem } from "../../interfaces/provisiones.interface";

interface PreviewDocumentoModalProps {
  modalPreview: boolean;
  documentUrl: string;
  loadingDocument: boolean;
  documentError: string;
  currentProvision: ProvisionItem | null;
  openPreview: (provision: ProvisionItem) => void;
  closePreview: () => void;
  downloadDocument: () => void;
  handleIframeError: () => void;
}

const PreviewDocumentoModal: React.FC<PreviewDocumentoModalProps> = ({
  modalPreview,
  documentUrl,
  loadingDocument,
  documentError,
  currentProvision,
  openPreview,
  closePreview,
  downloadDocument,
  handleIframeError
}) => {

  if (!modalPreview) return null;

  return (
    <div className='fixed inset-0 z-50 overflow-y-auto'>
      <div className='flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0'>
        <div className='fixed inset-0 transition-opacity' aria-hidden='true'>
          <div className='absolute inset-0 bg-gray-500 opacity-75' onClick={closePreview}></div>
        </div>

        <div className='inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full'>

          {/* Header del modal */}
          <div className='bg-white px-6 py-4 border-b border-gray-200'>
            <div className='flex items-center justify-between'>
              <div>
                <h3 className='text-lg font-semibold text-gray-900'>
                  Vista Previa del Documento
                </h3>
                {currentProvision && (
                  <p className='text-sm text-gray-600 mt-1'>
                    Provisión ID: {currentProvision.id_proviope} - {currentProvision.concepto}
                  </p>
                )}
              </div>
              <div className='flex items-center space-x-3'>
                {/* Botón de descarga */}
                <button
                  onClick={downloadDocument}
                  className='inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                  title='Descargar documento'
                >
                  <svg className='w-4 h-4 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                  </svg>
                  Descargar
                </button>
                {/* Botón de cerrar */}
                <button
                  onClick={closePreview}
                  className='inline-flex items-center p-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                  title='Cerrar vista previa'
                >
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Contenido */}
          <div className='bg-white px-6 py-4' style={{ height: '70vh' }}>
            {loadingDocument ? (
              <div className='w-full h-full flex items-center justify-center'>
                <div className='text-center'>
                  <svg className='animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600 mx-auto mb-4'
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'>
                    <circle className='opacity-25' cx='12' cy='12' r='10'
                      stroke='currentColor' strokeWidth='4'></circle>
                    <path className='opacity-75' fill='currentColor'
                      d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z'></path>
                  </svg>
                  <p className='text-sm text-gray-600'>Cargando documento...</p>
                </div>
              </div>
            ) : documentError ? (
                /* Estado de error */
              <div className='w-full h-full flex flex-col items-center justify-center p-8 text-center'>
                <div className='max-w-md'>
                  <svg className='mx-auto h-16 w-16 text-red-400 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z' />
                  </svg>

                  <h3 className='text-lg font-medium text-gray-900 mb-2'>
                    Error al cargar el documento
                  </h3>

                  <p className='text-sm text-red-600 mb-4'>
                    {documentError}
                  </p>

                  <div className='space-y-3'>
                    <button
                      onClick={downloadDocument}
                      className='w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700'
                    >
                        <svg className='w-4 h-4 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                        </svg>
                      Intentar descargar
                    </button>

                    {currentProvision && (
                      <button
                        onClick={() => openPreview(currentProvision)}
                        className='w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50'
                      >
                        <svg className='w-4 h-4 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
                        </svg>
                        Reintentar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : documentUrl ? (
                /* Vista previa del PDF */
              <div className='w-full h-full border border-gray-300 rounded bg-gray-50 flex flex-col'>
                <iframe
                  src={documentUrl + '#toolbar=1&navpanes=0&scrollbar=1'}
                  className='w-full h-full border-0'
                  title='Vista previa del documento'
                  style={{ minHeight: '500px' }}
                  onError={handleIframeError}
                />
              </div>
            ) : (
              <div className='flex items-center justify-center h-full'>
                <div className='text-center'>
                  <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                  </svg>
                  <p className='mt-2 text-sm text-gray-600'>
                    Preparando vista previa del documento...
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className='bg-gray-50 px-6 py-3 flex justify-between items-center'>
            <p className='text-xs text-gray-500'>
              Si el documento no se muestra correctamente, utilice el botón "Descargar" para obtener el archivo PDF.
            </p>
            <button
              onClick={closePreview}
              className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50'
            >
              Cerrar
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PreviewDocumentoModal;