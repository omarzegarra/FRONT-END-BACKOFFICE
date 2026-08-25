import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalManageOrder } from './useModalManageOrder';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ModalConfirmOrder } from '../ModalConfirmOrder/ModalConfirmOrder';
import { COUNTRY_FLAG } from '../../../adapter/format-order-list-v1';
import dayjs from 'dayjs';
import { formatDateFormYYYYMMDD } from '@global/utils/formatDate';
import { ArrowUpRightIcon, ArrowDownRightIcon } from '@heroicons/react/24/outline';

// Estados en los que se puede modificar la fecha de vencimiento de una orden ya existente
// (reunión PO, 2026-07-24) — en cualquier otro estado que llegue a Editar (ej. "Expirada", el
// único que hoy no bloquea el botón Editar sin ser uno de estos dos), el campo Fecha queda
// bloqueado. "Ingresada - NT" sigue el mismo criterio que "Ingresada" (confirmado con el usuario);
// no existe una variante "Parcialmente ejecutada - NT".
const ESTADOS_FECHA_EDITABLE = ['Ingresada', 'Ingresada - NT', 'Parcialmente ejecutada'];

interface IModalManageOrderProps {
	isOpen: boolean;
	onClose: () => void;
}

const ORDER_TYPE_OPTIONS = [
	{ value: 'Compra', label: 'Compra' },
	{ value: 'Venta',  label: 'Venta'  },
];

// Catálogo modalidad-orden (DIGIDE=2119) solo tiene 2 códigos reales, verificado con SQL directo
// contra BOLSA.CNFF002 el 2026-07-13 — "Correo electrónico" no tiene código, ver CLAUDE.md del
// backend (PENDIENTE DE CONSULTA con Hernando).
const MODALITY_OPTIONS = [
	{ value: 'Escritas',       label: 'Escritas'       },
	{ value: 'Aplicación web', label: 'Aplicación web' },
];

const PRICE_TYPE_OPTIONS = [
	{ value: 'Precio fijo',       label: 'Precio fijo'       },
	{ value: 'Precio de mercado', label: 'Precio de mercado' },
];

// Rediseño de vigencia (decisión de reunión con el PO, 2026-07-22): solo 2 opciones — se retira
// "Días" (código 1) como tipo de vigencia seleccionable. "Solo hoy" reemplaza a la vieja "Sin
// plazo de vigencia" (mismo código 3, mismo comportamiento de backend: vencimiento = fecha de
// emisión), con un label que autoexplica mejor qué significa.
const VALIDITY_OPTIONS = [
	{ value: '2', label: 'Fecha exacta' },
	{ value: '3', label: 'Solo hoy'     },
];

const BROKER_OPTIONS_NACIONAL   = [{ value: 'Nuam',      label: 'Nuam'      }];
const BROKER_OPTIONS_EXTRANJERO = [
	{ value: 'Viewtrade', label: 'Viewtrade' },
	{ value: 'Canaccord', label: 'Canaccord' },
];

// Editar (SBI-196): estos 4 selects se precargan con el código real del backend (ver
// useModalManageOrder.ts — orderDetail.idTipoOrden/idTipoOrdenWeb/tipoPrecio/idClaseMerca), no con
// la palabra completa que usan las options de arriba (pensadas para el flujo de creación, donde el
// propio <select> es la fuente de la palabra). Sin este set de options en código, el valor
// precargado no matchea ninguna opción y el campo se ve vacío aunque el dato sí llegó.
const ORDER_TYPE_OPTIONS_EDIT = [
	{ value: 'C', label: 'Compra' },
	{ value: 'V', label: 'Venta'  },
];

const MODALITY_OPTIONS_EDIT = [
	{ value: '3', label: 'Escritas'       },
	{ value: '1', label: 'Aplicación web' },
];

const PRICE_TYPE_OPTIONS_EDIT = [
	{ value: '2', label: 'Precio fijo'       },
	{ value: '1', label: 'Precio de mercado' },
];

const BROKER_OPTIONS_NACIONAL_EDIT   = [{ value: 'L', label: 'Nuam' }];
const BROKER_OPTIONS_EXTRANJERO_EDIT = [
	{ value: 'V', label: 'Viewtrade' },
	{ value: 'D', label: 'Canaccord' },
];

export const ModalManageOrder = ({ isOpen, onClose }: IModalManageOrderProps) => {
	const {
		order,
		control,
		handleSubmit,
		isValid,
		hasChanges,
		errors,
		watchTypePrice,
		watchTypeValidity,
		watchOrderType,
		clientsList,
		isFetchingClients,
		setSearchClient,
		instrumentOptions,
		isFetchingInstruments,
		setSearchInstrument,
		handleSelectInstrument,
		derivedBroker,
		isLoading,
		confirmState,
		handleConfirm,
		handleCancelConfirm,
		isLoadingCreate,
	} = useModalManageOrder();

	const isEditFlow = Boolean(order);

	// Rediseño de vigencia (reunión PO, 2026-07-22/24): al editar, "Tipo de vigencia" queda siempre
	// bloqueado (ya no se puede cambiar después de creada la orden) y "Fecha" solo se puede
	// modificar si el estado de la orden está en ESTADOS_FECHA_EDITABLE. El mínimo seleccionable
	// deja de ser un valor fijo ("mañana desde hoy") — pasa a ser "un día después de la fecha de
	// emisión real de la orden" (order.entryDate) al editar, o "mañana" al crear (emisión = hoy).
	// Esto permite que hoy sea una fecha válida al editar una orden emitida en un día anterior,
	// sin permitir nunca el mismo día de emisión (para eso existe "Solo hoy").
	const isFechaBloqueadaPorEstado = isEditFlow && !ESTADOS_FECHA_EDITABLE.includes(order?.status ?? '');
	const minExpirationDate = isEditFlow && order?.entryDate
		? dayjs(formatDateFormYYYYMMDD(order.entryDate)).add(1, 'day').startOf('day').toDate()
		: dayjs().add(1, 'day').startOf('day').toDate();

	const submitLabel = isEditFlow ? 'Guardar cambios' :
		watchOrderType === 'Compra' ? 'Ingresar Compra' :
		watchOrderType === 'Venta'  ? 'Ingresar Venta'  :
		'Ingresar orden';

	const submitVariant = isEditFlow ? 'primary' :
		watchOrderType === 'Compra' ? 'green'  :
		watchOrderType === 'Venta'  ? 'danger' :
		'primary';

	return (
		<>
			<CustomModal
				open={isOpen}
				onClose={onClose}
				width='832px'
				className='overflow-hidden'>
				<div className='rof-gray-placeholders px-5 pt-3 pb-6'>
				{/* Placeholder gris #777EA0 (Figma), sin tocar ningún átomo compartido — mismo criterio
				   y misma regla que ya se aplicó en FilterRegisterOrders.tsx (ver el comentario
				   completo ahí): ::placeholder para inputs reales, :has() para el "Seleccione..." de
				   CustomSelectForms (no es un placeholder real, es texto normal que solo debe pintarse
				   gris mientras el input nativo oculto de MUI siga en value=""). */}
				<style>{`
					.rof-gray-placeholders input::placeholder {
						color: #777EA0 !important;
						opacity: 1 !important;
					}
					.rof-gray-placeholders .MuiSelect-select:has(+ input[value=""]) {
						color: #777EA0 !important;
					}
					/* Figma "Tipo de orden" (2026-08-21): color + espacio para el ícono a la izquierda,
					   solo en el select de orderType — "C"/"V" son los valores reales en edición
					   (ORDER_TYPE_OPTIONS_EDIT), "Compra"/"Venta" los de creación (ORDER_TYPE_OPTIONS).
					   Sin el [name="orderType"], "V" también pintaría el Broker cuando vale "Viewtrade". */
					.rof-gray-placeholders .MuiSelect-select:has(+ input[name="orderType"][value="Compra"]),
					.rof-gray-placeholders .MuiSelect-select:has(+ input[name="orderType"][value="C"]) {
						color: #008428 !important;
						padding-left: 40px !important;
					}
					.rof-gray-placeholders .MuiSelect-select:has(+ input[name="orderType"][value="Venta"]),
					.rof-gray-placeholders .MuiSelect-select:has(+ input[name="orderType"][value="V"]) {
						color: #BC251D !important;
						padding-left: 40px !important;
					}
				`}</style>
				<h3 className='text-2xl font-bold text-[#14205B]'>{order ? 'Editar' : 'Nueva'} orden</h3>

				{isLoading ? (
					<div className='flex justify-center py-12 text-sm text-gray-400'>Cargando...</div>
				) : (
					// autoComplete="off" a nivel de formulario (no se tocan los átomos compartidos
					// CustomInput/CustomSearchInput) — ninguno de estos campos (cantidad, precio, cliente,
					// emisor, etc.) se beneficia de las sugerencias de historial del navegador.
					<form onSubmit={handleSubmit} autoComplete='off' className='mt-5 flex flex-col gap-5'>
						{/* Fila 1: Tipo de orden | Cliente */}
						<div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
							<div className='relative'>
								<CustomSelectForms
									control={control}
									name='orderType'
									options={isEditFlow ? ORDER_TYPE_OPTIONS_EDIT : ORDER_TYPE_OPTIONS}
									width='100%'
									label='Tipo de orden*'
									variant='secondary'
									placeholder='Seleccione'
									disabled={isEditFlow}
								/>
								{/* Ícono a la izquierda del valor (Figma 2026-08-21) — overlay posicionado desde
								   afuera, sin tocar CustomSelectForms (sin hook para personalizar el valor
								   renderizado). "bottom" en vez de "top": el label de arriba no tiene una
								   altura fija entre variantes, pero la caja del select sí (height='50px'
								   default), así que "bottom" la centra sin depender de esa altura. */}
								{(watchOrderType === 'Compra' || watchOrderType === 'C') && (
									<ArrowUpRightIcon
										// strokeWidth default de Heroicons es 1.5 — 4 para que el trazo se vea
										// más grueso/denso, más cerca del Figma (confirmado en vivo, 2026-08-21).
										strokeWidth={4}
										className='pointer-events-none absolute left-3 bottom-4 h-[18px] w-[18px]'
										style={{ color: '#008428' }}
									/>
								)}
								{(watchOrderType === 'Venta' || watchOrderType === 'V') && (
									<ArrowDownRightIcon
										strokeWidth={4}
										className='pointer-events-none absolute left-3 bottom-4 h-[18px] w-[18px]'
										style={{ color: '#BC251D' }}
									/>
								)}
							</div>
							<CustomSearchInput
								control={control}
								name='customer'
								width='100%'
								label='Cliente*'
								options={clientsList}
								loading={isFetchingClients}
								onSearch={setSearchClient}
								placeholder='Digite nombre o código de cliente'
								variant='secondary'
								disabled={isEditFlow}
							/>
						</div>

						{/* Fila 2: Modalidad | Emisor */}
						<div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
							<CustomSelectForms
								control={control}
								name='orderMode'
								options={isEditFlow ? MODALITY_OPTIONS_EDIT : MODALITY_OPTIONS}
								width='100%'
								label='Modalidad de orden*'
								variant='secondary'
								placeholder='Seleccione'
								disabled={isEditFlow}
							/>
							<CustomSearchInput
								control={control}
								name='emitter'
								options={instrumentOptions}
								loading={isFetchingInstruments}
								onSearch={setSearchInstrument}
								onSelect={handleSelectInstrument}
								variant='secondary'
								label='Buscar por nemónico o nombre de Emisor*'
								placeholder='Digite nemónico o nombre de Emisor'
								width='100%'
								disabled={isEditFlow}
								renderOption={({ key, ...optionProps }, option) => (
									<li {...optionProps} key={key}>
										<img
											src={COUNTRY_FLAG[option.data?.codigoPais] ?? ''}
											alt={option.data?.codigoPais}
											style={{ height: '1em', width: 'auto', marginRight: 8, borderRadius: 2, flexShrink: 0 }}
										/>
										{option.label}
									</li>
								)}
								renderStartAdornment={(data) =>
									data?.codigoPais ? (
										<img
											src={COUNTRY_FLAG[data.codigoPais] ?? ''}
											alt={data.codigoPais}
											style={{ height: '1em', width: 'auto', marginRight: 8, borderRadius: 2, flexShrink: 0 }}
										/>
									) : null
								}
							/>
						</div>

						{/* Fila 3: Cantidad | Tipo de precio | Precio */}
						<div className='grid grid-cols-3 gap-5'>
							<CustomInput
								control={control}
								name='quantity'
								width='100%'
								label='Cantidad*'
								errorMessage={errors.quantity?.message}
								// errorMessageVariant='stacked' (en vez del hack de classNameContainer con
								// pb-8 fijo): el mensaje empuja el layout en flujo normal, ocupando solo el
								// alto real que necesita — con pb-8 fijo quedaba un hueco enorme cuando el
								// mensaje entraba en una sola línea (confirmado en vivo, 2026-08-20).
								errorMessageVariant='stacked'
								placeholder='Digite cantidad'
								variant='secondary'
								type='number'
							/>
							<CustomSelectForms
								control={control}
								name='typePrice'
								options={isEditFlow ? PRICE_TYPE_OPTIONS_EDIT : PRICE_TYPE_OPTIONS}
								width='100%'
								label='Tipo de precio*'
								variant='secondary'
								placeholder='Seleccione'
								// Reunión PO 2026-08-14: el tipo de precio ya no se puede modificar después
								// de creada la orden — reemplaza la vieja regla de PYMS-1749 (que solo lo
								// bloqueaba para Viewtrade), acá siempre bloqueado en edición (mismo criterio
								// ya usado para "Tipo de vigencia", ver más abajo).
								disabled={isEditFlow}
							/>
							<CustomInput
								control={control}
								name='fixedPrice'
								width='100%'
								label='Precio*'
								errorMessage={errors.fixedPrice?.message}
								// Ver comentario en el campo Cantidad — mismo motivo, mismo fix.
								errorMessageVariant='stacked'
								placeholder='Digite precio'
								variant='secondary'
								type='number'
								// "1" = Precio de mercado en modo edición (código real, ver
								// PRICE_TYPE_OPTIONS_EDIT) — sin este caso, el precio quedaba editable
								// para una orden a precio de mercado.
								disabled={watchTypePrice === 'Precio de mercado' || watchTypePrice === '1'}
								// Decisión de negocio: no truncar la precisión real del precio a 2
								// decimales — el backend/AS400 no lo exige (ver validación con el usuario).
								unlimitedDecimals
								// Decisión de negocio (2026-07-21): a Precio de mercado no se muestra el
								// valor de ejecución en ningún lado — el campo queda deshabilitado y vacío,
								// sin ninguna pista del monto real.
							/>
						</div>

						{/* Fila 4: Tipo vigencia | Fecha/Días | Broker */}
						<div className='grid grid-cols-3 gap-5'>
							<CustomSelectForms
								control={control}
								name='typeValidity'
								options={VALIDITY_OPTIONS}
								width='100%'
								label='Tipo de vigencia*'
								variant='secondary'
								placeholder='Seleccione'
								// Reunión PO 2026-07-24: el tipo de vigencia ya no se puede modificar después
								// de creada la orden — reemplaza la vieja regla de PYMS-1749 (que solo lo
								// bloqueaba para Viewtrade), acá siempre bloqueado en edición.
								// Reunión PO 2026-08-14: además, Precio de mercado solo admite "Solo hoy" —
								// el select queda bloqueado también mientras esté seleccionado ese tipo de
								// precio (el valor ya se fuerza a "3" en useModalManageOrder.ts).
								disabled={isEditFlow || watchTypePrice === 'Precio de mercado' || watchTypePrice === '1'}
							/>

							{/* Rediseño de vigencia (2026-07-22/24): Fecha y Días coexisten siempre en el
							   mismo espacio, dividido a la mitad, vinculados bidireccionalmente (ver
							   useModalManageOrder.ts). Deshabilitados en "Solo hoy" (código '3', el
							   vencimiento lo calcula el backend solo) y también al editar una orden cuyo
							   estado no permite modificar la fecha (ver ESTADOS_FECHA_EDITABLE). */}
							<div className='flex gap-2'>
								<div className='flex-1 min-w-0'>
									<CustomDatePicker
										control={control}
										name='date'
										label='Fecha*'
										errorMessage={errors.date?.message}
										// errorMessageVariant='stacked' (CustomDatePicker lo soporta igual que
										// CustomInput) — mismo fix que Cantidad/Precio/Días: el mensaje empuja el
										// layout en flujo normal en vez de quedar posicionado absoluto con un
										// hueco fijo reservado aparte.
										errorMessageVariant='stacked'
										// 'stacked' agrega un contenedor flex-col con gap-1 (4px) entre label e
										// input -que Tipo de vigencia/Broker no tienen- desalineando el campo
										// verticalmente respecto al resto de la fila (confirmado midiendo con
										// getBoundingClientRect: 668.59 vs 664.61). -mb-1 en el label cancela
										// ese gap sin tocar el átomo. El "!" es necesario: el margin:0 propio de
										// MUI Typography (misma especificidad, gana por orden de inyección de
										// emotion) ignoraba la utilidad de Tailwind sin forzar !important.
										// Verificado en vivo con Playwright.
										labelClassName='!-mb-1'
										width='100%'
										floatingLabelText={false}
										disableWeekends={false}
										disabled={watchTypeValidity === '3' || isFechaBloqueadaPorEstado}
										minDate={minExpirationDate}
									/>
								</div>
								<div className='flex-1 min-w-0'>
									<CustomInput
										control={control}
										name='quantityDays'
										width='100%'
										label='Días*'
										errorMessage={errors.quantityDays?.message}
										// Ver comentario en Cantidad/Precio — mismo motivo, mismo fix.
										errorMessageVariant='stacked'
										placeholder=''
										variant='secondary'
										type='number'
										disabled={watchTypeValidity === '3' || isFechaBloqueadaPorEstado}
									/>
								</div>
							</div>

							<CustomSelectForms
								control={control}
								name='broker'
								options={
									isEditFlow
										? (derivedBroker === 'Viewtrade' ? BROKER_OPTIONS_EXTRANJERO_EDIT : BROKER_OPTIONS_NACIONAL_EDIT)
										: (derivedBroker === 'Viewtrade' ? BROKER_OPTIONS_EXTRANJERO : BROKER_OPTIONS_NACIONAL)
								}
								width='100%'
								label='Broker*'
								variant='secondary'
								placeholder='Seleccione'
								disabled={isEditFlow || derivedBroker !== 'Viewtrade'}
							/>
						</div>

						{/* Footer */}
						<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
							<CustomButton
								variant='outline'
								sizes='sm'
								type='button'
								className='h-14'
								onClick={onClose}>
								Cancelar
							</CustomButton>
							<CustomButton
								variant={submitVariant}
								sizes='sm'
								type='submit'
								className='h-14'
								style={!isEditFlow && watchOrderType === 'Compra' && isValid ? { backgroundColor: '#16B364', borderColor: '#16B364' } : undefined}
								disabled={!isValid || !hasChanges}>
								{submitLabel}
							</CustomButton>
						</div>
					</form>
				)}
				</div>
			</CustomModal>

			<ModalConfirmOrder
				isOpen={confirmState.isOpen}
				data={confirmState.data!}
				onConfirm={handleConfirm}
				onCancel={handleCancelConfirm}
				isLoading={isLoadingCreate}
			/>
		</>
	);
};
