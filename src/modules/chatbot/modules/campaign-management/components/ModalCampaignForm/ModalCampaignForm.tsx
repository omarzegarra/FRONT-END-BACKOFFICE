import { useEffect, useRef, useState } from 'react';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useQuery } from '@tanstack/react-query';
import { CampaignModal } from '../CampaignModal/CampaignModal';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { CampaignCreateRequest, CampaignResponse, CampaignUpdateRequest } from '../../interfaces/campaign.interface';
import { listTemplates, getCamposCliente } from '../../../whatsapp-templates/services/whatsapp-template.service';
import { CampaignTemplateFieldResponse, TemplateResponse } from '../../../whatsapp-templates/interfaces/template.interface';
import { WhatsAppPreview } from '../../../whatsapp-templates/components/WhatsAppPreview/WhatsAppPreview';
import { uploadCampaignPdf } from '../../services/campaign-management.service';

const schema = yup.object({
	nombre:      yup.string().required('El nombre es requerido').max(200),
	asunto:      yup.string().required('El asunto es requerido').max(300),
	descripcion: yup.string().max(500).optional(),
	textoCuerpo: yup.string().max(1024).optional(),
	fechaEnvio:  yup.string().optional(),
});

type FormValues = yup.InferType<typeof schema>;
type ModoContenido = 'texto' | 'plantilla';
type FechaMode = 'ahora' | 'programar';

type CreateProps = {
	campaign?: undefined;
	onConfirm: (data: CampaignCreateRequest, pdf?: File, enviarAhora?: boolean) => void;
};

type EditProps = {
	campaign: CampaignResponse;
	onConfirm: (data: CampaignUpdateRequest) => void;
};

type Props = (CreateProps | EditProps) & {
	open: boolean;
	onClose: () => void;
	isPending: boolean;
};

const CharCount = ({ value, max }: { value: string; max: number }) => {
	const len = value?.length ?? 0;
	const over = len > max;
	return (
		<span className={`text-xs ml-auto ${over ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
			{len}/{max}
		</span>
	);
};

export const ModalCampaignForm = ({ open, onClose, onConfirm, isPending, campaign }: Props) => {
	const isEdit = !!campaign;
	useEscapeKey(open, onClose);

	const [modo, setModo]                     = useState<ModoContenido>('texto');
	const [templateSeleccionado, setTemplate] = useState<TemplateResponse | null>(null);
	const [varMappings, setVarMappings]       = useState<string[]>([]);
	const [initialVarStr, setInitialVarStr]   = useState('');
	const [fechaMode, setFechaMode]           = useState<FechaMode>('ahora');
	const [pdfFile, setPdfFile]               = useState<File | null>(null);
	const [pdfUploading, setPdfUploading]     = useState(false);
	const [uploadedPdf, setUploadedPdf]       = useState<{ nombre: string; ruta: string } | null>(null);
	const [touched, setTouched]               = useState(false);
	const [pendingConfirm, setPendingConfirm] = useState<{ body: CampaignCreateRequest; pdf?: File; enviarAhora: boolean } | null>(null);
	const fileInputRef                        = useRef<HTMLInputElement>(null);

	const { data: templatesData } = useQuery({
		queryKey: ['whatsapp-templates-approved'],
		queryFn: async () => {
			const res = await listTemplates();
			return (res.data ?? []).filter((t: TemplateResponse) => t.estado === 'APPROVED');
		},
		enabled: open,
	});
	const approvedTemplates = templatesData ?? [];

	const { data: camposCliente = [] } = useQuery<CampaignTemplateFieldResponse[]>({
		queryKey: ['whatsapp-campos-cliente'],
		queryFn: async () => {
			const res = await getCamposCliente();
			return res.data ?? [];
		},
		enabled: open && modo === 'plantilla',
	});

	const {
		register,
		handleSubmit,
		reset,
		watch,
		formState: { errors, isValid, isDirty, touchedFields },
	} = useForm<FormValues>({
		resolver: yupResolver(schema),
		mode: 'onChange',
	});

	const textoCuerpoValue = watch('textoCuerpo') ?? '';
	const descripcionValue = watch('descripcion') ?? '';
	const fechaEnvioValue  = watch('fechaEnvio');
	const hasChanges       = isDirty || touched;

	useEffect(() => {
		if (!open) return;
		setPdfFile(null);
		setTouched(false);
		setTemplate(null);
		setPendingConfirm(null);
		if (isEdit && campaign) {
			setModo(campaign.tipoContenido === 'PLANTILLA' ? 'plantilla' : 'texto');
			setInitialVarStr(campaign.templateVariables ?? '');
			setFechaMode(campaign.fechaEnvio ? 'programar' : 'ahora');
			setUploadedPdf(campaign.pdfNombre ? { nombre: campaign.pdfNombre, ruta: campaign.pdfRuta } : null);
			reset({
				nombre:      campaign.nombre ?? '',
				asunto:      campaign.asunto ?? '',
				descripcion: campaign.descripcion ?? '',
				textoCuerpo: campaign.textoCuerpo ?? '',
				fechaEnvio:  campaign.fechaEnvio ? campaign.fechaEnvio.slice(0, 16) : '',
			});
		} else {
			reset();
			setModo('texto');
			setFechaMode('ahora');
			setUploadedPdf(null);
			setInitialVarStr('');
			setVarMappings([]);
		}
	}, [open, isEdit, campaign, reset]);

	useEffect(() => {
		if (!open) return;
		if (isEdit && campaign?.templateNombre && approvedTemplates.length > 0) {
			setTemplate(approvedTemplates.find((t) => t.nombre === campaign.templateNombre) ?? null);
		}
	}, [open, approvedTemplates, isEdit, campaign?.templateNombre]);

	const varCount = templateSeleccionado?.cuerpo
		? (templateSeleccionado.cuerpo.match(/\{\{[^}]+\}\}/g) ?? []).length
		: 0;

	useEffect(() => {
		const saved = initialVarStr.split(',').map(v => v.trim()).filter(Boolean);
		const effectiveCount = Math.max(varCount, saved.length);
		setVarMappings(Array.from({ length: effectiveCount }, (_, i) => saved[i] ?? ''));
	}, [varCount, initialVarStr]);

	const handleClose = () => {
		reset();
		setPdfFile(null);
		setModo('texto');
		setFechaMode('ahora');
		setTouched(false);
		setTemplate(null);
		setInitialVarStr('');
		setVarMappings([]);
		setPendingConfirm(null);
		onClose();
	};

	const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setPdfFile(file);
		if (isEdit) {
			setPdfUploading(true);
			try {
				const res = await uploadCampaignPdf(file);
				if (!res.success || !res.data) {
					toast.error(res.message ?? 'Error al subir el PDF');
					setPdfFile(null);
					return;
				}
				setUploadedPdf({ nombre: res.data.nombre, ruta: res.data.url });
				setTouched(true);
			} catch {
				toast.error('Error al subir el PDF');
				setPdfFile(null);
			} finally {
				setPdfUploading(false);
			}
		}
	};

	const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setTemplate(approvedTemplates.find((t) => t.nombre === e.target.value) ?? null);
		setInitialVarStr('');
		setVarMappings([]);
		if (isEdit) setTouched(true);
	};

	const handleAddVar = () => {
		setVarMappings(prev => [...prev, '']);
		if (isEdit) setTouched(true);
	};

	const varsMapped = varMappings.length === 0 || varMappings.every(v => v.trim() !== '');

	const nowLocalISO = () => {
		const d = new Date();
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
	};

	const onSubmit = (data: FormValues) => {
		const fechaEnvio = fechaMode === 'programar' ? (data.fechaEnvio || undefined) : nowLocalISO();

		if (isEdit) {
			const body: CampaignUpdateRequest = {
				nombre:      data.nombre || undefined,
				asunto:      data.asunto || undefined,
				descripcion: data.descripcion || undefined,
				fechaEnvio,
			};
			if (modo === 'texto') {
				body.tipoContenido = 'TEXTO';
				body.textoCuerpo   = data.textoCuerpo || undefined;
				body.pdfNombre     = uploadedPdf?.nombre || undefined;
				body.pdfRuta       = uploadedPdf?.ruta   || undefined;
			} else if (templateSeleccionado) {
				body.tipoContenido     = 'PLANTILLA';
				body.templateNombre    = templateSeleccionado.nombre;
				body.templateIdioma    = templateSeleccionado.idioma ?? 'es';
				body.templateVariables = varMappings.filter(v => v).join(',') || undefined;
			}
			(onConfirm as (data: CampaignUpdateRequest) => void)(body);
		} else {
			const body: CampaignCreateRequest = {
				nombre:      data.nombre,
				asunto:      data.asunto,
				descripcion: data.descripcion,
				fechaEnvio,
			};
			if (modo === 'texto') {
				body.tipoContenido = 'TEXTO';
				body.textoCuerpo   = data.textoCuerpo;
				body.pdfNombre     = pdfFile?.name;
			} else if (templateSeleccionado) {
				body.tipoContenido     = 'PLANTILLA';
				body.templateNombre    = templateSeleccionado.nombre;
				body.templateIdioma    = templateSeleccionado.idioma ?? 'es';
				body.templateVariables = varMappings.filter(v => v).join(',') || undefined;
			}
			setPendingConfirm({ body, pdf: modo === 'texto' ? (pdfFile ?? undefined) : undefined, enviarAhora: fechaMode === 'ahora' });
		}
	};

	const handleConfirm = () => {
		if (!pendingConfirm) return;
		(onConfirm as (data: CampaignCreateRequest, pdf?: File, enviarAhora?: boolean) => void)(
			pendingConfirm.body, pendingConfirm.pdf, pendingConfirm.enviarAhora
		);
		setPendingConfirm(null);
	};

	const isSubmitDisabled = isEdit
		? !hasChanges || isPending || pdfUploading || (modo === 'plantilla' && !templateSeleccionado) || (modo === 'plantilla' && !varsMapped) || (modo === 'texto' && !textoCuerpoValue.trim()) || (fechaMode === 'programar' && !fechaEnvioValue)
		: !isValid || isPending || (modo === 'plantilla' && !templateSeleccionado) || (modo === 'plantilla' && !varsMapped) || (modo === 'texto' && !textoCuerpoValue?.trim()) || (fechaMode === 'programar' && !fechaEnvioValue);

	return (
		<>
		<CampaignModal open={open} onClose={handleClose} disableBackdropClick={!!pendingConfirm}>
			<div className='flex flex-col gap-5 mt-4'>

				{/* Header */}
				<div>
					<h3 className='font-medium text-2xl text-blue-400'>
						{isEdit ? 'Editar Campaña' : 'Nueva Campaña'}
					</h3>
					{isEdit && campaign && (
						<p className='text-sm text-gray-500 mt-1'>ID: {campaign.id} — {campaign.estado}</p>
					)}
				</div>

				<form
					onSubmit={handleSubmit(onSubmit)}
					onChange={isEdit ? () => setTouched(true) : undefined}
					className='flex flex-col gap-4'
				>
					{/* Nombre */}
					<div className='flex flex-col gap-1'>
						<label className='text-sm font-medium text-gray-700'>
							Nombre de la campaña <span className='text-red-500'>*</span>
						</label>
						<input
							{...register('nombre')}
							placeholder={isEdit ? undefined : 'Ej: Campaña julio 2025'}
							className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
						/>
						{errors.nombre && <span className='text-xs text-red-500'>{errors.nombre.message}</span>}
					</div>

					{/* Asunto */}
					<div className='flex flex-col gap-1'>
						<label className='text-sm font-medium text-gray-700'>
							Asunto <span className='text-red-500'>*</span>
						</label>
						<input
							{...register('asunto')}
							placeholder={isEdit ? undefined : 'Ej: Información importante para usted'}
							className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
						/>
						{errors.asunto && <span className='text-xs text-red-500'>{errors.asunto.message}</span>}
					</div>

					{/* Descripción */}
					<div className='flex flex-col gap-1'>
						<div className='flex items-center'>
							<label className='text-sm font-medium text-gray-700'>Descripción</label>
							{isEdit && <CharCount value={descripcionValue} max={500} />}
						</div>
						<textarea
							{...register('descripcion')}
							rows={2}
							placeholder={isEdit ? undefined : 'Objetivo de la campaña...'}
							className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 resize-none'
						/>
					</div>

					{/* Tipo de contenido */}
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-700'>Tipo de contenido</label>
						<div className='flex gap-2'>
							{(['texto', 'plantilla'] as ModoContenido[]).map((m) => (
								<button
									key={m}
									type='button'
									onClick={() => { setModo(m); if (isEdit) setTouched(true); }}
									className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
										modo === m
											? 'bg-blue-500 text-white border-blue-500'
											: 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
									}`}>
									{m === 'texto' ? 'Texto libre' : 'Plantilla WhatsApp'}
								</button>
							))}
						</div>
					</div>

					{/* Texto libre */}
					{modo === 'texto' && (
						<>
							<div className='flex flex-col gap-1'>
								<div className='flex items-center'>
									<label className='text-sm font-medium text-gray-700'>
										Cuerpo del mensaje <span className='text-red-500'>*</span>
									</label>
									<CharCount value={textoCuerpoValue} max={1024} />
								</div>
								<textarea
									{...register('textoCuerpo')}
									rows={isEdit ? 4 : 3}
									placeholder={isEdit ? undefined : 'Texto que recibirá el cliente...'}
									className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 resize-none'
								/>
								{(isEdit ? touched : touchedFields.textoCuerpo) && !textoCuerpoValue?.trim() && (
									<span className='text-xs text-red-500'>El cuerpo del mensaje es requerido</span>
								)}
							</div>

							{/* PDF */}
							<div className='flex flex-col gap-1'>
								{isEdit && <label className='text-sm font-medium text-gray-700'>PDF adjunto</label>}

								{/* PDF existente (edit) */}
								{isEdit && uploadedPdf && !pdfFile && (
									<div className='flex items-center gap-3 border border-blue-300 bg-blue-50 rounded-lg px-3 py-2'>
										<svg className='w-5 h-5 text-blue-500 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
											<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' />
										</svg>
										<span className='text-sm text-gray-700 truncate flex-1'>{(() => { try { return decodeURIComponent(uploadedPdf.nombre); } catch { return uploadedPdf.nombre; } })()}</span>
										<button type='button' onClick={() => fileInputRef.current?.click()} className='text-xs text-blue-500 hover:underline shrink-0'>Cambiar</button>
										<button type='button' onClick={() => { setUploadedPdf(null); setTouched(true); }} className='text-gray-400 hover:text-red-500 text-xl leading-none'>&times;</button>
									</div>
								)}

								{/* Subiendo */}
								{pdfUploading && (
									<div className='flex items-center gap-2 text-sm text-blue-500'>
										<CircularProgress size={16} />
										<span>Subiendo PDF...</span>
									</div>
								)}

								{/* Archivo seleccionado (create) */}
								{!isEdit && pdfFile && (
									<div className='flex items-center gap-3 border border-blue-300 bg-blue-50 rounded-lg px-3 py-2'>
										<svg className='w-5 h-5 text-blue-500 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
											<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' />
										</svg>
										<span className='text-sm text-gray-700 truncate flex-1'>{pdfFile.name}</span>
										<span className='text-xs text-gray-400 shrink-0'>{(pdfFile.size / 1024).toFixed(0)} KB</span>
										<button type='button' onClick={() => setPdfFile(null)} className='text-gray-400 hover:text-red-500 text-xl leading-none'>&times;</button>
									</div>
								)}

								{/* Botón de subida */}
								{((!isEdit && !pdfFile) || (isEdit && !uploadedPdf && !pdfUploading)) && (
									<>
										<label
											htmlFor='campaign-pdf-upload'
											className='cursor-pointer flex items-center justify-center gap-2 border border-dashed border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors select-none'>
											<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
												<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12' />
											</svg>
											{isEdit ? 'Subir PDF' : 'Adjuntar PDF (opcional)'}
										</label>
										{!isEdit && <span className='text-xs text-gray-400'>Máx. 10 MB</span>}
									</>
								)}

								{/* Nuevo PDF subido (edit) */}
								{isEdit && pdfFile && uploadedPdf && !pdfUploading && (
									<div className='flex items-center gap-2'>
										<span className='text-xs text-green-600 font-medium'>✓ {pdfFile.name}</span>
										<button type='button' onClick={() => { setPdfFile(null); setUploadedPdf(null); setTouched(true); }} className='text-xs text-red-500 hover:underline'>Quitar</button>
									</div>
								)}

								<input
									ref={fileInputRef}
									id='campaign-pdf-upload'
									type='file'
									accept='.pdf,application/pdf'
									className='hidden'
									onChange={handleFileChange}
								/>
							</div>
						</>
					)}

					{/* Plantilla */}
					{modo === 'plantilla' && (
						<div className='flex flex-col gap-3 bg-green-50 border border-green-200 rounded-xl p-4'>
							{approvedTemplates.length === 0 ? (
								<p className='text-sm text-gray-500'>
									{isEdit
										? 'No hay plantillas aprobadas disponibles.'
										: <>No hay plantillas aprobadas. Crea y espera la aprobación de Meta desde <span className='font-medium text-blue-500'>Gestionar plantillas</span>.</>
									}
								</p>
							) : (
								<>
									<div className='flex flex-col gap-1'>
										<label className='text-sm font-medium text-gray-700'>
											Plantilla aprobada <span className='text-red-500'>*</span>
										</label>
										<select
											value={templateSeleccionado?.nombre ?? ''}
											onChange={handleTemplateChange}
											className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-green-400 bg-white'>
											<option value=''>Seleccione una plantilla</option>
											{approvedTemplates.map((t) => (
												<option key={t.nombre} value={t.nombre}>
													{t.nombre} — {t.categoria}
												</option>
											))}
										</select>
									</div>

									{!isEdit && templateSeleccionado && (
										<WhatsAppPreview
											headerFormat={templateSeleccionado.headerFormat}
											headerText={templateSeleccionado.encabezado}
											headerImageUrl={templateSeleccionado.headerEjemploUrl?.startsWith('http') ? templateSeleccionado.headerEjemploUrl : undefined}
											cuerpo={templateSeleccionado.cuerpo}
											piePagina={templateSeleccionado.piePagina}
										/>
									)}

									{(templateSeleccionado || isEdit) && (
										<div className='flex flex-col gap-2'>
											<label className='text-sm font-medium text-gray-700'>
												Variables del mensaje {varMappings.length > 0 && <span className='text-red-500'>*</span>}
											</label>

											{varCount === 0 && varMappings.length === 0 && (
												<p className='text-xs text-gray-500 italic'>
													No se detectaron variables en el cuerpo de la plantilla. Si la plantilla tiene variables, agrégalas manualmente.
												</p>
											)}

											{varMappings.map((val, i) => (
												<div key={i} className='flex items-center gap-2'>
													<span className='text-xs font-mono bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 text-gray-600 shrink-0'>
														{`{{${i + 1}}}`}
													</span>
													<select
														value={val}
														onChange={e => {
															const v = e.target.value;
															setVarMappings(prev => prev.map((x, idx) => idx === i ? v : x));
															if (isEdit) setTouched(true);
														}}
														className='flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-green-400 bg-white'>
														<option value=''>Seleccionar campo...</option>
														{camposCliente.map(c => (
															<option key={c.campo} value={c.campo}>
																{c.descripcion} — ej: {c.ejemplo}
															</option>
														))}
													</select>
													{i >= varCount && (
														<button
															type='button'
															onClick={() => {
																setVarMappings(prev => prev.filter((_, idx) => idx !== i));
																if (isEdit) setTouched(true);
															}}
															className='text-gray-400 hover:text-red-500 text-lg leading-none shrink-0'>
															×
														</button>
													)}
												</div>
											))}
										</div>
									)}
								</>
							)}
						</div>
					)}

					{/* Fecha de envío */}
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-700'>
							Envío {fechaMode === 'programar' && <span className='text-red-500'>*</span>}
						</label>
						<div className='flex gap-2'>
							{(['ahora', 'programar'] as FechaMode[]).map((m) => (
								<button
									key={m}
									type='button'
									onClick={() => { setFechaMode(m); if (isEdit) setTouched(true); }}
									className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
										fechaMode === m
											? 'bg-blue-500 text-white border-blue-500'
											: 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
									}`}>
									{m === 'ahora' ? 'Enviar ahora' : 'Programar envío'}
								</button>
							))}
						</div>
						{fechaMode === 'programar' && (
							<input
								{...register('fechaEnvio')}
								type='datetime-local'
								min={(() => { const n = new Date(); n.setMinutes(n.getMinutes() - n.getTimezoneOffset()); return n.toISOString().slice(0, 16); })()}
								className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
							/>
						)}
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
							disabled={isSubmitDisabled}
							className='px-5 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2'>
							{isPending && <CircularProgress size={16} sx={{ color: 'white' }} />}
							{isPending
								? (isEdit ? 'Guardando...' : 'Creando...')
								: (isEdit ? 'Guardar cambios' : 'Crear campaña')}
						</button>
					</div>
				</form>
			</div>
		</CampaignModal>

		{!isEdit && (
			<CustomModalConfirmation
				open={!!pendingConfirm}
				onClose={() => setPendingConfirm(null)}
				onConfirm={handleConfirm}
				title='¿Crear campaña?'
				content={(() => {
					const nombre = pendingConfirm?.body.nombre ?? '';
					const dt = pendingConfirm?.body.fechaEnvio;
					if (dt) {
						const [datePart, timePart] = dt.split('T');
						const [year, month, day] = datePart.split('-');
						return `"${nombre}" se programará para el ${day}/${month}/${year} a las ${timePart?.slice(0, 5) ?? ''}.`;
					}
					return `"${nombre}" se enviará de inmediato a todos los clientes del segmento.`;
				})()}
				question='¿Confirmas la creación de la campaña?'
				labelPrimary='Confirmar'
				labelSecundary='Cancelar'
			/>
		)}
		</>
	);
};
