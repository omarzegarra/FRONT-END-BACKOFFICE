'use client';

interface Props {
  headerFormat?: string;
  headerText?: string;
  headerImageUrl?: string;
  cuerpo?: string;
  piePagina?: string;
}

export const WhatsAppPreview = ({
  headerFormat,
  headerText,
  headerImageUrl,
  cuerpo,
  piePagina,
}: Props) => {
  const hasContent = cuerpo?.trim() || headerText?.trim() || headerFormat;

  return (
    <div className='flex flex-col gap-2'>
      <p className='text-xs font-medium text-gray-500 uppercase tracking-wide'>Vista previa</p>
      <div className='bg-[#e5ddd5] rounded-xl p-3 flex justify-end min-h-[120px]'>
        <div className='bg-white rounded-xl overflow-hidden shadow-sm w-64'>
          {!hasContent ? (
            <div className='flex items-center justify-center h-24 text-gray-300 text-sm px-3 text-center'>
              Completa el formulario para ver la vista previa
            </div>
          ) : (
            <>
              {/* Header imagen */}
              {headerFormat === 'IMAGE' && (
                headerImageUrl ? (
                  <img
                    src={headerImageUrl}
                    alt='Encabezado'
                    className='w-full object-cover max-h-40'
                  />
                ) : (
                  <div className='flex items-center justify-center bg-gray-100 h-28 text-gray-400 text-4xl'>
                    🖼️
                  </div>
                )
              )}

              {/* Header video */}
              {headerFormat === 'VIDEO' && (
                <div className='flex items-center justify-center bg-gray-800 h-28 text-white text-4xl'>
                  ▶
                </div>
              )}

              {/* Header documento */}
              {headerFormat === 'DOCUMENT' && (
                <div className='flex items-center gap-2 bg-gray-50 border-b border-gray-200 px-3 py-2'>
                  <span className='text-lg'>📄</span>
                  <span className='text-xs text-gray-600'>Documento adjunto</span>
                </div>
              )}

              {/* Header texto */}
              {headerFormat === 'TEXT' && headerText?.trim() && (
                <div className='px-3 pt-3 pb-1'>
                  <p className='font-semibold text-gray-900 text-sm'>{headerText}</p>
                </div>
              )}

              {/* Cuerpo */}
              {cuerpo?.trim() && (
                <div className='px-3 pt-2 pb-1'>
                  <p className='text-sm text-gray-800 whitespace-pre-wrap'>{cuerpo}</p>
                </div>
              )}

              {/* Pie de página */}
              {piePagina?.trim() && (
                <div className='px-3 pb-1'>
                  <p className='text-xs text-gray-400'>{piePagina}</p>
                </div>
              )}

              {/* Timestamp */}
              <div className='flex justify-end px-3 pb-2 pt-1'>
                <span className='text-xs text-gray-400'>12:00 ✓✓</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
