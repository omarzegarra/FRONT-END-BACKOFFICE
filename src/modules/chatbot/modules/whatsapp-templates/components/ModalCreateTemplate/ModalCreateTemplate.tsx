'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { CircularProgress } from '@mui/material';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { templateCreateSchema, TemplateCreateSchema } from '../../schemas/template.schema';
import { CampaignTemplateFieldResponse } from '../../interfaces/template.interface';
import { uploadTemplateMedia } from '../../services/whatsapp-template.service';
import { WhatsAppPreview } from '../WhatsAppPreview/WhatsAppPreview';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: TemplateCreateSchema) => void;
  isPending: boolean;
  camposCliente: CampaignTemplateFieldResponse[];
}

const CATEGORIAS = [
  { value: 'MARKETING', label: 'Marketing' },
  { value: 'UTILITY', label: 'Utilidad' },
];

type HeaderFormat = 'NONE' | 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT';

const HEADER_TYPES: { value: HeaderFormat; label: string }[] = [
  { value: 'NONE',     label: 'Sin encabezado' },
  { value: 'TEXT',     label: 'Texto' },
  { value: 'IMAGE',    label: 'Imagen' },
  { value: 'VIDEO',    label: 'Video' },
  { value: 'DOCUMENT', label: 'Documento' },
];

const MEDIA_ACCEPT: Partial<Record<HeaderFormat, string>> = {
  IMAGE:    'image/jpeg,image/png,image/webp',
  VIDEO:    'video/mp4,video/3gpp',
  DOCUMENT: 'application/pdf',
};

type UploadState = 'idle' | 'uploading' | 'done' | 'error';

export const ModalCreateTemplate = ({ open, onClose, onConfirm, isPending, camposCliente }: Props) => {
  const [showCampos, setShowCampos] = useState(false);
  const [headerFormat, setHeaderFormat] = useState<HeaderFormat>('NONE');
  const [ejemplos, setEjemplos] = useState<string[]>([]);
  const [varMappings, setVarMappings] = useState<(CampaignTemplateFieldResponse | null)[]>([]);
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadedFilename, setUploadedFilename] = useState<string | null>(null);
  const [uploadedFileSize, setUploadedFileSize] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TemplateCreateSchema>({
    resolver: yupResolver(templateCreateSchema),
    mode: 'onChange',
    defaultValues: { idioma: 'es', headerFormat: 'NONE' },
  });

  const cuerpo    = watch('cuerpo') ?? '';
  const nombre    = watch('nombre') ?? '';
  const categoria = watch('categoria') ?? '';
  const encabezado = watch('encabezado') ?? '';
  const piePagina  = watch('piePagina') ?? '';

  const isMediaFormat = headerFormat === 'IMAGE' || headerFormat === 'VIDEO' || headerFormat === 'DOCUMENT';

  const uniqueVarIndices = [...new Set((cuerpo.match(/\{\{\d+\}\}/g) ?? []).map((v) => parseInt(v.replace(/\D/g, ''))))]
    .sort((a, b) => a - b);
  const variableCount = uniqueVarIndices.length;
  const wordCount = cuerpo.replace(/\{\{\d+\}\}/g, '').trim().split(/\s+/).filter(Boolean).length;
  const variableDensityHigh = variableCount > 0 && wordCount < variableCount * 3;
  const hasNonSequentialVars = uniqueVarIndices.length > 0 && uniqueVarIndices.some((v, i) => v !== i + 1);

  useEffect(() => {
    setEjemplos((prev) => Array.from({ length: variableCount }, (_, i) => prev[i] ?? ''));
    setVarMappings((prev) => Array.from({ length: variableCount }, (_, i) => prev[i] ?? null));
  }, [variableCount]);

  const canSubmit =
    nombre.trim().length > 0 &&
    /^[a-z0-9_]+$/.test(nombre) &&
    categoria !== '' &&
    cuerpo.trim().length > 0 &&
    !variableDensityHigh &&
    !hasNonSequentialVars &&
    (!isMediaFormat || uploadState === 'done') &&
    (variableCount === 0 || ejemplos.every((e) => e.trim().length > 0));

  const formatBytes = (bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  };

  const resetUpload = () => {
    setUploadState('idle');
    setPreviewUrl(null);
    setUploadedFilename(null);
    setUploadedFileSize(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  useEffect(() => {
    if (!open) return;
    reset();
    setShowCampos(false);
    setHeaderFormat('NONE');
    setEjemplos([]);
    setVarMappings([]);
    setUploadState('idle');
    setPreviewUrl(null);
    setUploadedFilename(null);
    setUploadedFileSize(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [open, reset]);

  const handleClose = () => {
    reset();
    setShowCampos(false);
    setHeaderFormat('NONE');
    setEjemplos([]);
    setVarMappings([]);
    resetUpload();
    onClose();
  };

  const submitWithEjemplos = useCallback(
    handleSubmit((data) => {
      onConfirm({ ...data, ejemplosCuerpo: variableCount > 0 ? ejemplos : undefined });
    }),
    [handleSubmit, onConfirm, ejemplos, variableCount]
  );

  const handleHeaderFormat = (fmt: HeaderFormat) => {
    setHeaderFormat(fmt);
    setValue('headerFormat', fmt, { shouldValidate: true });
    setValue('encabezado', '', { shouldValidate: false });
    setValue('headerMediaUrl', '', { shouldValidate: false });
    setValue('headerPublicUrl', '', { shouldValidate: false });
    resetUpload();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadState('uploading');
    setUploadError(null);
    setPreviewUrl(null);
    setUploadedFilename(null);

    try {
      const res = await uploadTemplateMedia(file);
      if (!res.success || !res.data) {
        setUploadState('error');
        setUploadError(res.message ?? 'Error al subir el archivo');
        return;
      }
      setValue('headerMediaUrl', res.data.url, { shouldValidate: true });
      setValue('headerPublicUrl', res.data.localUrl ?? '', { shouldValidate: false });
      setUploadedFilename(file.name);
      setUploadedFileSize(res.data.tamanoBytes ?? null);
      setUploadState('done');
      if (file.type.startsWith('image/')) {
        setPreviewUrl(URL.createObjectURL(file));
      }
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : 'Error al subir el archivo';
      setUploadState('error');
      setUploadError(msg);
    }
  };

  const insertarVariable = (campo: CampaignTemplateFieldResponse) => {
    const count = (cuerpo.match(/\{\{\d+\}\}/g) ?? []).length;
    setValue('cuerpo', `${cuerpo}{{${count + 1}}}`, { shouldValidate: true });
    setVarMappings(prev => {
      const next = [...prev];
      next[count] = campo;
      return next;
    });
  };

  return (
    <CustomModal open={open} onClose={handleClose} width='45%'>
      <div className='flex flex-col gap-4 mt-4'>
        <h3 className='font-medium text-2xl text-blue-400'>Nueva Plantilla WhatsApp</h3>

        <div className='flex gap-6'>
          {/* ── Formulario ── */}
          <form onSubmit={submitWithEjemplos} className='flex flex-col gap-4 flex-1 min-w-0'>

            {/* Nombre */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm font-medium text-gray-700'>
                Nombre <span className='text-red-500'>*</span>
              </label>
              <input
                {...register('nombre')}
                placeholder='Ej: bienvenida_cliente'
                className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
              />
              <span className='text-xs text-gray-400'>Solo minúsculas, números y guiones bajos</span>
              {errors.nombre && <span className='text-xs text-red-500'>{errors.nombre.message}</span>}
            </div>

            {/* Categoría */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm font-medium text-gray-700'>
                Categoría <span className='text-red-500'>*</span>
              </label>
              <select
                {...register('categoria')}
                className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 bg-white'>
                <option value=''>Seleccione una categoría</option>
                {CATEGORIAS.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              {errors.categoria && <span className='text-xs text-red-500'>{errors.categoria.message}</span>}
              {categoria === 'UTILITY' && (
                <div className='flex gap-2 bg-amber-50 border border-amber-300 rounded-lg px-3 py-2 text-xs text-amber-800'>
                  <span className='shrink-0 mt-0.5'>⚠️</span>
                  <div className='flex flex-col gap-1'>
                    <span className='font-semibold'>Categoría Utilidad — requisitos de Meta</span>
                    <span>El mensaje debe ser transaccional o informativo: confirmaciones, recordatorios, actualizaciones de cuenta o estado.</span>
                    <span className='font-medium'>Evita palabras promocionales</span>
                    <span className='text-amber-700'>promociones · descuentos · ofertas · gratis · exclusivo · gana · aprovecha</span>
                    <span>Si el mensaje incluye esas palabras, Meta lo rechazará con <span className='font-mono'>INCORRECT_CATEGORY</span>. Usa <span className='font-semibold'>Marketing</span> en ese caso.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Tipo de encabezado */}
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-medium text-gray-700'>Tipo de encabezado</label>
              <div className='flex flex-wrap gap-2'>
                {HEADER_TYPES.map((ht) => (
                  <button
                    key={ht.value}
                    type='button'
                    onClick={() => handleHeaderFormat(ht.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                      headerFormat === ht.value
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                    }`}>
                    {ht.label}
                  </button>
                ))}
              </div>

              {/* Encabezado texto */}
              {headerFormat === 'TEXT' && (
                <div className='flex flex-col gap-1'>
                  <input
                    {...register('encabezado')}
                    placeholder='Ej: Grupo Coril'
                    className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                  />
                  {errors.encabezado && <span className='text-xs text-red-500'>{errors.encabezado.message}</span>}
                </div>
              )}

              {/* Upload de media */}
              {isMediaFormat && (
                <div className='flex flex-col gap-2'>
                  <input
                    ref={fileInputRef}
                    type='file'
                    accept={MEDIA_ACCEPT[headerFormat]}
                    className='hidden'
                    onChange={handleFileChange}
                  />

                  {uploadState === 'idle' && (
                    <button
                      type='button'
                      onClick={() => fileInputRef.current?.click()}
                      className='flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors w-fit'>
                      <span>📎</span>
                      Seleccionar {headerFormat === 'IMAGE' ? 'imagen' : headerFormat === 'VIDEO' ? 'video' : 'documento'}
                    </button>
                  )}

                  {uploadState === 'uploading' && (
                    <div className='flex items-center gap-2 text-sm text-blue-500'>
                      <CircularProgress size={16} />
                      <span>Subiendo archivo...</span>
                    </div>
                  )}

                  {uploadState === 'done' && (
                    <div className='flex items-center gap-2'>
                      <span className='text-xs text-green-600 font-medium'>
                        ✓ {uploadedFilename}{uploadedFileSize !== null ? ` (${formatBytes(uploadedFileSize)})` : ''}
                      </span>
                      <button
                        type='button'
                        onClick={() => {
                          resetUpload();
                          setValue('headerMediaUrl', '', { shouldValidate: false });
                          setValue('headerPublicUrl', '', { shouldValidate: false });
                          fileInputRef.current?.click();
                        }}
                        className='text-xs text-blue-500 hover:underline'>
                        Cambiar
                      </button>
                    </div>
                  )}

                  {uploadState === 'error' && (
                    <div className='flex flex-col gap-1'>
                      <span className='text-xs text-red-500'>{uploadError}</span>
                      <button
                        type='button'
                        onClick={() => fileInputRef.current?.click()}
                        className='text-xs text-blue-500 hover:underline w-fit'>
                        Intentar de nuevo
                      </button>
                    </div>
                  )}

                  <span className='text-xs text-gray-400'>
                    {headerFormat === 'IMAGE' && 'Imagen JPG/PNG/WEBP · Máx. 5 MB · Meta revisa este archivo durante la aprobación.'}
                    {headerFormat === 'VIDEO' && 'Video MP4/3GPP · Máx. 16 MB · Meta revisa este archivo durante la aprobación.'}
                    {headerFormat === 'DOCUMENT' && 'Documento PDF · Máx. 100 MB · Meta revisa este archivo durante la aprobación.'}
                  </span>
                </div>
              )}
            </div>

            {/* Cuerpo */}
            <div className='flex flex-col gap-1'>
              <div className='flex items-center justify-between'>
                <label className='text-sm font-medium text-gray-700'>
                  Cuerpo del mensaje <span className='text-red-500'>*</span>
                </label>
                {camposCliente.length > 0 && (
                  <button
                    type='button'
                    onClick={() => setShowCampos((p) => !p)}
                    className='text-xs text-blue-500 hover:underline'>
                    {showCampos ? 'Ocultar variables' : 'Ver variables disponibles'}
                  </button>
                )}
              </div>

              {showCampos && (
                <div className='bg-blue-50 border border-blue-200 rounded-lg p-3 flex flex-col gap-2'>
                  <p className='text-xs text-gray-500'>
                    Haz clic en un campo para insertar su variable en el cuerpo:
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    {camposCliente.map((campo) => (
                      <button
                        key={campo.campo}
                        type='button'
                        onClick={() => insertarVariable(campo)}
                        title={`${campo.descripcion} — Ej: ${campo.ejemplo}`}
                        className='text-xs bg-white border border-blue-300 text-blue-600 rounded-full px-3 py-1 hover:bg-blue-100 transition-colors'>
                        {campo.campo}
                      </button>
                    ))}
                  </div>
                  <p className='text-xs text-gray-400'>
                    Las variables se insertan como <code>{'{{1}}'}</code>, <code>{'{{2}}'}</code>, etc.
                  </p>
                </div>
              )}

              <textarea
                {...register('cuerpo')}
                rows={4}
                placeholder='Ej: Hola {{1}}, te contactamos desde Grupo Coril...'
                className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 resize-none'
              />
              {errors.cuerpo && <span className='text-xs text-red-500'>{errors.cuerpo.message}</span>}
              {variableDensityHigh && (
                <div className='flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700'>
                  <svg className='w-4 h-4 mt-0.5 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                      d='M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' />
                  </svg>
                  <span>
                    Hay demasiadas variables en relación al texto ({variableCount} variable{variableCount > 1 ? 's' : ''}, {wordCount} palabra{wordCount !== 1 ? 's' : ''}).
                    Meta requiere al menos 3 palabras de texto por variable.
                    Ej: <em>"Hola {'{{1}}'}, te informamos que tu solicitud fue aprobada."</em>
                  </span>
                </div>
              )}
              {hasNonSequentialVars && (
                <div className='flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-700'>
                  <svg className='w-4 h-4 mt-0.5 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                      d='M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' />
                  </svg>
                  <span>
                    Variables no secuenciales: {uniqueVarIndices.map((v) => `{{${v}}}`).join(', ')}.
                    Meta requiere <strong>{'{{1}}'}</strong>, <strong>{'{{2}}'}</strong>, <strong>{'{{3}}'}</strong>... sin saltar números.
                    Revisa el cuerpo y corrige la numeración.
                  </span>
                </div>
              )}
            </div>

            {/* Ejemplos de variables — requerido por Meta */}
            {variableCount > 0 && (
              <div className='flex flex-col gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3'>
                <p className='text-xs font-medium text-amber-800'>
                  Valores de ejemplo para Meta <span className='text-red-500'>*</span>
                </p>
                <p className='text-xs text-amber-700'>
                  Meta requiere ejemplos realistas para aprobar la plantilla.
                </p>
                {Array.from({ length: variableCount }, (_, i) => (
                  <div key={i} className='flex items-center gap-2'>
                    <span className='text-xs font-mono text-amber-700 w-8 shrink-0'>{`{{${uniqueVarIndices[i]}}}`}</span>
                    <input
                      value={ejemplos[i] ?? ''}
                      onChange={(e) => {
                        const next = [...ejemplos];
                        next[i] = e.target.value;
                        setEjemplos(next);
                      }}
                      placeholder={varMappings[i]?.ejemplo ? `Ej: ${varMappings[i].ejemplo}` : `Ej: valor${i + 1}`}
                      className='flex-1 border border-amber-300 rounded-lg px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-amber-500 bg-white'
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Pie de página */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm font-medium text-gray-700'>Pie de página (opcional)</label>
              <input
                {...register('piePagina')}
                placeholder='Ej: Grupo Coril S.A.'
                className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
              />
              {errors.piePagina && <span className='text-xs text-red-500'>{errors.piePagina.message}</span>}
            </div>

            {/* Acciones */}
            <div className='flex justify-end gap-3 mt-2'>
              <button
                type='button'
                onClick={handleClose}
                className='px-5 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-50 transition-colors'>
                Cancelar
              </button>
              <button
                type='submit'
                disabled={!canSubmit || isPending}
                className='px-5 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2'>
                {isPending && <CircularProgress size={16} sx={{ color: 'white' }} />}
                {isPending ? 'Enviando a Meta...' : 'Crear plantilla'}
              </button>
            </div>
          </form>

          {/* ── Vista previa en vivo ── */}
          <div className='w-72 shrink-0 flex flex-col gap-3 sticky top-0'>
            <WhatsAppPreview
              headerFormat={headerFormat !== 'NONE' ? headerFormat : undefined}
              headerText={encabezado}
              headerImageUrl={previewUrl ?? undefined}
              cuerpo={cuerpo}
              piePagina={piePagina}
            />
          </div>
        </div>
      </div>
    </CustomModal>
  );
};
