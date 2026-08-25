import { useCallback, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
	manageOrderModalSchema,
	ManageOrderModalSchema,
} from "../../../schema/manage-order-modal.schema";
import { DEFAULT_VALUES_MANAGE_ORDER } from "../../../const";
import { useRegisterOrders } from "../../../provider/RegisterOrdersProvider";
import { useGetListClients } from "../../../hooks/useGetListClients";
import { useGetOrderDetail } from "../../../hooks/useGetOrderDetail";
import {
	registrarOrdenV1,
	getListIssuers,
	preconfirmarOrden,
	preconfirmarActualizacion,
	actualizarOrdenV1,
} from "../../../services/register-order.service";
import {
	IEmisorV1,
	IPreconfirmarOrdenRequest,
	IActualizarOrdenRequest,
	IOrderConfirmSummary,
} from "../../../interfaces/register-orders.interface";
import {
	buildOrderConfirmSummary,
	buildPreconfirmarRequest,
	buildActualizarOrdenRequest,
} from "../../../adapter/format-order-register";
import { COUNTRY_TO_BROKER, BROKER_TO_MARKET_V1 } from "../../../adapter/format-order-list-v1";
import { BROKER_CODE_TO_NAME_V1 } from "../../../adapter/format-order-register";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { formatDateFormYYYYMMDD, formatDateDDMMYYYY } from "@global/utils/formatDate";
import { useQueryParamsOrdersStore } from "../../../store/useQueryParamsOrdersStore";

export const useModalManageOrder = () => {
	const { order, modalManageOrder, isTransmissionActive } = useRegisterOrders();
	const [dataInitialized, setDataInitialized] = useState(false);
	const queryClient = useQueryClient();
	const updateOrderFromSSE = useQueryParamsOrdersStore((state) => state.updateOrderFromSSE);

	const setLoader = useLoaderStore((state) => state.setLoader);

	const [searchClient, setSearchClient] = useState("");
	const [searchInstrument, setSearchInstrument] = useState("");
	const [currentIssuer, setCurrentIssuer] = useState<IEmisorV1 | undefined>();
	// Bug encontrado en vivo (2026-07-27, orden con nemónico "CONTINC2"): distinto de `currentIssuer`
	// truthy — este flag marca que YA TERMINAMOS de intentar resolver el emisor de la orden en
	// edición, haya traído match o no. Necesario porque una orden real puede referenciar un nemónico
	// que hoy ya no resuelve contra `/ordenes/emisores` (el endpoint cambió de tabla origen de
	// BOLSA.BOLSF24 a BOLSA.DMAVAL1 el 2026-07-22, commit `9d6dff7` del backend — DMAVAL1 es
	// intencionalmente el catálogo de instrumentos vigentes, sin los obsoletos que sí traía BOLSF24;
	// confirmado con el usuario que en producción va a haber histórico real con nemónicos así). Sin
	// este flag, el efecto de re-baseline de abajo exigía `currentIssuer` truthy para destrabar
	// "Guardar cambios" — si el emisor nunca resolvía, quedaba deshabilitado para siempre, sin
	// ningún error visible, incluso para cambios en campos que no dependen del emisor (fecha,
	// cantidad, precio).
	const [issuerResolutionAttempted, setIssuerResolutionAttempted] = useState(false);

	const [confirmState, setConfirmState] = useState<{
		isOpen: boolean;
		data: IOrderConfirmSummary | null;
		// Crear (IPreconfirmarOrdenRequest) y Editar (IActualizarOrdenRequest) apuntan al endpoint
		// v1 — ver handleConfirm más abajo, que distingue por `order`.
		pendingPayload: IPreconfirmarOrdenRequest | IActualizarOrdenRequest | null;
	}>({ isOpen: false, data: null, pendingPayload: null });

	// Baseline de isDirty para edición: se marca en `true` recién cuando el form terminó de
	// precargarse por completo, incluido el intento de resolver `emitter` (ver
	// `issuerResolutionAttempted` arriba y el efecto de re-baseline más abajo — depende de ese
	// intento haberse asentado, no de que haya encontrado match). Hasta entonces no se puede
	// confiar en `isDirty`.
	const [isEditBaselineSet, setIsEditBaselineSet] = useState(false);

	const { orderDetail, isFetchingOrderDetail } = useGetOrderDetail();

	const {
		control,
		handleSubmit,
		formState: { errors, isValid, isDirty },
		reset,
		getValues,
		watch,
		setValue,
		setError,
	} = useForm<ManageOrderModalSchema>({
		defaultValues: DEFAULT_VALUES_MANAGE_ORDER,
		mode: "onChange",
		resolver: yupResolver(manageOrderModalSchema),
		// entryDate llega al validador de `date` (manage-order-modal.schema.ts, test
		// "es-posterior-a-emision") — al editar, el mínimo de vigencia pasa a ser la fecha de
		// emisión real de la orden en vez de "hoy" fijo (reunión PO, 2026-07-24).
		// isEdit llega al validador de `emitter` (mismo archivo, test "emisor-requerido-en-creacion")
		// — bug encontrado en vivo 2026-07-27: en edición ese campo siempre está deshabilitado y
		// precargado, y puede quedar vacío para siempre si el nemónico de la orden ya no resuelve
		// contra /ordenes/emisores (ver `issuerResolutionAttempted` más abajo). Exigirlo iba a dejar
		// el formulario permanentemente inválido en ese caso, bloqueando cambios en campos que no
		// dependen del emisor.
		context: { entryDate: order?.entryDate, isEdit: Boolean(order) },
	});

	const watchTypePrice    = watch("typePrice");
	const watchTypeValidity = watch("typeValidity");
	const watchOrderType    = watch("orderType");
	// Broker real de la orden en edición ('L'/'V'/'D', ver BROKER_OPTIONS_*_EDIT) — a diferencia de
	// derivedBroker (que solo distingue país y nunca puede dar "Canaccord"), este es el valor
	// precargado desde orderDetail.idClaseMerca (ver más abajo), necesario para PYMS-1749.
	const watchBroker       = watch("broker");

	const derivedBroker = currentIssuer
		? COUNTRY_TO_BROKER[currentIssuer.codigoPais] ?? ""
		: "";

	// ── Populate form for edit flow ──────────────────────────────────────────
	useEffect(() => {
		if (orderDetail && order) {
			// currentIssuer no se limpia solo al cambiar de orden (el modal no se desmonta entre
			// una edición y otra) — sin este reset, quedaba el emisor de la orden editada
			// anteriormente y derivedBroker (que depende de currentIssuer.codigoPais) resolvía mal
			// el país/broker de la orden nueva hasta que el usuario recargara la página.
			setCurrentIssuer(undefined);
			setIsEditBaselineSet(false);
			setIssuerResolutionAttempted(false);
			setValue("orderType",    orderDetail.idTipoOrden,    { shouldValidate: true });
			setValue("orderMode",    orderDetail.idTipoOrdenWeb, { shouldValidate: true });
			setValue("quantity",     orderDetail.tituCant,       { shouldValidate: true });
			setValue("customer",     orderDetail.codCli,         { shouldValidate: true });
			setValue("market",       orderDetail.idTipoMerca,    { shouldValidate: true });
			setValue("orderNumber",  orderDetail.nroOrden,       { shouldValidate: true });

			// Broker se setea siempre (no solo en mercado extranjero) — el select de edición usa
			// options con la letra de catálogo como value (ver ModalManageOrder.tsx), así que una
			// orden nacional también necesita su valor real ("L") para poder mostrarse seleccionada.
			setValue("broker", orderDetail.idClaseMerca, { shouldValidate: true });

			setValue("typePrice", orderDetail.tipoPrecio, { shouldValidate: true });
			if (orderDetail.tipoPrecio === "2") {
				// Se precarga tal cual llega del backend (hasta 8 decimales, ej. "150.00000000") —
				// no se redondea. Decisión de negocio: no truncar la precisión real del precio, ya
				// que el backend/AS400 no impone un límite de 2 decimales (VMAX11 es DECIMAL(19,11)).
				setValue("fixedPrice", orderDetail.mvalorMax, { shouldValidate: true });
			}

			// Rediseño de vigencia (reunión PO, 2026-07-22): el UI ya solo tiene "Fecha exacta"(2)/
			// "Solo hoy"(3). Una orden vieja con vigencia "Días" (tipoVigencia="1") se mapea acá a
			// "Fecha exacta", usando la fecha real ya guardada (fecVen) sin importar el código
			// original — la fecha real siempre está disponible independientemente de cómo se haya
			// configurado la vigencia al crearla. "Solo hoy" se mantiene tal cual.
			if (orderDetail.tipoVigencia === "3") {
				setValue("typeValidity", "3", { shouldValidate: true });
			} else {
				const fecVenIso = formatDateFormYYYYMMDD(orderDetail.fecVen);
				setValue("typeValidity", "2", { shouldValidate: true });
				setValue("date", fecVenIso, { shouldValidate: true });
				// quantityDays se setea acá directo (no solo vía el efecto de sincronización de
				// abajo): ese efecto tiene una guarda que ignora resultados <1 (una fecha nueva no
				// puede ser hoy/pasado) — pero una orden ya EXISTENTE sí puede tener vencimiento hoy
				// o vencido, y sin este set explícito, "Días" quedaba con cualquier valor residual
				// que hubiera en el form de una edición/creación anterior (bug encontrado en vivo).
				const diasReal = dayjs(fecVenIso).startOf("day").diff(dayjs().startOf("day"), "day");
				setValue("quantityDays", String(Math.max(diasReal, 0)), { shouldValidate: true });
			}

			setValue("observation", orderDetail.observacion, { shouldValidate: true });
			setSearchClient(orderDetail.codCli);
			// emitter se resuelve más abajo, una vez que la búsqueda por nemónico traiga el emisor
			// completo (ver efecto siguiente) — acá alcanza con disparar la búsqueda.
			setSearchInstrument(orderDetail.titulo);
			setDataInitialized(true);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [orderDetail]);

	useEffect(() => {
		// El guard `dataInitialized` solo debe frenar esto mientras se está precargando una orden
		// para editar (evita pisar el valor real recién cargado antes de que termine el efecto de
		// arriba) — en creación (`order` es null) `dataInitialized` nunca pasa a `true`, así que con
		// `!dataInitialized` a secas esta limpieza jamás corría: el precio tecleado quedaba visible
		// (aunque deshabilitado) al cambiar a "Precio de mercado".
		if (order && !dataInitialized) return;
		if (watchTypePrice !== "Precio fijo" && watchTypePrice !== "2") {
			setValue("fixedPrice", "", { shouldValidate: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [watchTypePrice]);

	// Reunión PO 2026-08-14: Precio de mercado solo admite vigencia "Solo hoy" — al elegirlo (o
	// precargarlo en edición), se fuerza typeValidity="3" aunque el usuario tuviera otra cosa
	// seleccionada. El propio select de "Tipo de vigencia" queda deshabilitado en ese caso
	// (ModalManageOrder.tsx), pero este efecto cubre también el caso de precarga en edición.
	useEffect(() => {
		if (order && !dataInitialized) return;
		const esPrecioMercado = watchTypePrice === "Precio de mercado" || watchTypePrice === "1";
		if (esPrecioMercado && watchTypeValidity !== "3") {
			setValue("typeValidity", "3", { shouldValidate: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [watchTypePrice]);

	// "Solo hoy" (código '3'): el vencimiento lo calcula el backend solo (= fecha de emisión), así
	// que Fecha/Días no aplican — se vacían al elegir esta opción. Al volver a "Fecha exacta" no se
	// autorellenan de nuevo acá a propósito (el usuario vuelve a elegir/tipear).
	useEffect(() => {
		if (order && !dataInitialized) return;
		if (watchTypeValidity === "3") {
			setValue("date", "", { shouldValidate: true });
			setValue("quantityDays", "", { shouldValidate: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [watchTypeValidity]);

	// Sincronización bidireccional Fecha↔Días (rediseño de vigencia, reunión PO 2026-07-22): "Días"
	// es un campo de conveniencia 100% del frontend — nunca viaja al backend (ver
	// format-order-register.ts), solo existe para no obligar al usuario a calcular la fecha a mano.
	// Cada efecto solo llama a setValue si el valor recalculado difiere del actual — así, cuando
	// Fecha dispara un recálculo de Días, ese nuevo Días dispara a su vez un recálculo de Fecha,
	// pero da exactamente el mismo valor de Fecha que ya había → el guard de igualdad corta la
	// cadena ahí, sin necesitar un ref/flag para evitar el loop.
	const watchDate         = watch("date");
	const watchQuantityDays = watch("quantityDays");

	useEffect(() => {
		if (order && !dataInitialized) return;
		if (watchTypeValidity !== "2" || !watchDate) return;
		const dias = dayjs(watchDate).startOf("day").diff(dayjs().startOf("day"), "day");
		if (!Number.isInteger(dias) || dias < 1) return;
		if (String(dias) !== getValues("quantityDays")) {
			setValue("quantityDays", String(dias), { shouldValidate: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [watchDate, watchTypeValidity]);

	useEffect(() => {
		if (order && !dataInitialized) return;
		if (watchTypeValidity !== "2" || !watchQuantityDays) return;
		const dias = Number(watchQuantityDays);
		if (!Number.isInteger(dias) || dias < 1) return;
		const nuevaFecha = dayjs().startOf("day").add(dias, "day").format("YYYY-MM-DD");
		if (nuevaFecha !== getValues("date")) {
			setValue("date", nuevaFecha, { shouldValidate: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [watchQuantityDays, watchTypeValidity]);

	// ── Client search ────────────────────────────────────────────────────────
	const { clientsList, isFetchingClients } = useGetListClients(searchClient);

	// ── Instrument search ────────────────────────────────────────────────────
	const { data: issuersRaw = [], isFetching: isFetchingInstruments } = useQuery({
		queryKey: ["instruments-modal", searchInstrument],
		queryFn: async () => {
			const raw = await getListIssuers(searchInstrument);
			return raw.data ?? [];
		},
		initialData: [],
		enabled: searchInstrument.trim().length >= 2,
	});

	// Memoizar opciones para evitar loop infinito en CustomSearchInput
	// (su useEffect depende de `options` por referencia)
	const instrumentOptions = useMemo(
		() => (issuersRaw as IEmisorV1[]).map((item) => ({
			value: item.nemonico + '_' + item.codigoPais,
			label: item.nombre,
			data: item,
		})),
		[issuersRaw]
	);

	// Editar: CustomSearchInput solo puede mostrar el label de Emisor si el valor del form matchea
	// exactamente el `value` de una de sus opciones ("<nemonico>_<codigoPais>"), no el nemónico
	// plano — por eso acá, apenas la búsqueda (disparada arriba con orderDetail.titulo) trae el
	// emisor completo, se fija `emitter` con ese mismo formato y se guarda `currentIssuer`. Esto
	// también hace que `derivedBroker` (más abajo) resuelva bien el país del emisor en edición,
	// igual que en creación — sin esto, currentIssuer nunca se llenaba en edición porque solo se
	// setea al hacer click en una sugerencia del autocomplete, algo que no pasa al precargar.
	useEffect(() => {
		if (!order || !orderDetail || currentIssuer || issuerResolutionAttempted) return;
		// Espera a que `searchInstrument` ya haya sido seteado al nemónico real de la orden (lo
		// hace el efecto de populate, arriba) y a que la búsqueda de ese texto haya asentado — sin
		// esto, se podía marcar `issuerResolutionAttempted` en true prematuramente, mientras
		// `searchInstrument` todavía tenía el valor ("" u otro) de una edición anterior.
		if (searchInstrument !== orderDetail.titulo || isFetchingInstruments) return;
		const match = instrumentOptions.find((opt) => opt.data?.nemonico === orderDetail.titulo);
		if (match) {
			setCurrentIssuer(match.data);
			setValue("emitter", match.value, { shouldValidate: true });
		} else {
			// Bug encontrado en vivo (2026-07-27): sin este fallback, `emitter` se quedaba en "" y
			// `buildActualizarOrdenRequest`/`buildPreconfirmarRequest` (format-order-register.ts,
			// `issuer?.nemonico ?? form.emitter ?? ''`) mandaban `emisorCodigo: ""` al backend —
			// el desbloqueo de "Guardar cambios" de más abajo no alcanzaba solo, el backend igual
			// rechazaba con 400 ("no debe estar vacío"). `orderDetail.titulo` SÍ es el nemónico real
			// y conocido de la orden (viene del backend, no del catálogo de búsqueda) — sirve como
			// `emisorCodigo` aunque no podamos enriquecerlo con nombre/país para mostrar en el
			// autocomplete (el campo va deshabilitado en edición de todas formas).
			setValue("emitter", orderDetail.titulo, { shouldValidate: true });
		}
		// Se marca en true haya traído match o no — ver comentario de `issuerResolutionAttempted`
		// más arriba.
		setIssuerResolutionAttempted(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [instrumentOptions, orderDetail, order, currentIssuer, issuerResolutionAttempted, searchInstrument, isFetchingInstruments]);

	// Re-baseline de isDirty (PYMS-1751 — no permitir avanzar a confirmación sin cambios reales).
	// Recién acá el form terminó de precargarse por completo, incluido el intento de resolver
	// `emitter` — hasta este punto `isDirty` compararía contra DEFAULT_VALUES_MANAGE_ORDER (los
	// defaults de "Nueva orden") y el form aparecería "modificado" apenas se abre, sin que el
	// usuario haya tocado nada. `reset(getValues())` fija los valores actuales como nuevo default
	// sin cambiar nada visible.
	// Depende de `issuerResolutionAttempted`, NO de `currentIssuer` (bug encontrado en vivo,
	// 2026-07-27): si el emisor nunca resuelve, `currentIssuer` se queda `undefined` para siempre y
	// este efecto nunca corría — "Guardar cambios" quedaba deshabilitado sin poder editar nada de
	// la orden, sin ningún error visible.
	useEffect(() => {
		if (!order || !dataInitialized || !issuerResolutionAttempted || isEditBaselineSet) return;
		reset(getValues());
		setIsEditBaselineSet(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [order, dataInitialized, issuerResolutionAttempted, isEditBaselineSet]);

	// useCallback para referencia estable — evita que el useEffect de
	// CustomSearchInput re-dispare en cada render del padre
	//
	// En edición no debe hacer nada: CustomSearchInput llama a onSelect automáticamente apenas
	// `emitter` matchea una opción (también cuando ese match lo produce el efecto de arriba al
	// precargar, no solo un click real del usuario) — sin este guard, pisaba broker/market con la
	// derivación por país (pensada para creación) justo después de setearlos con el código real de
	// orderDetail.idClaseMerca/idTipoMerca, dejando el select de Broker con un valor que ya no
	// matcheaba ninguna opción.
	const handleSelectInstrument = useCallback((issuer?: IEmisorV1) => {
		if (!issuer || order) return;
		setCurrentIssuer(issuer);
		setValue("broker", COUNTRY_TO_BROKER[issuer.codigoPais] ?? "", { shouldValidate: true });
		setValue("market", issuer.codigoPais,                          { shouldValidate: true });
	}, [setValue, order]);

	// ── Mutation: register new order (v1, POST /ordenes/ordenes) ────────────
	// Reemplaza al legacy POST /ordenes/save (migrado 2026-08-03) — necesario para que
	// transmisionActiva=true realmente publique a FIX (el legacy no tenía ningún concepto de
	// transmisión, por eso el toggle no tenía efecto real en la creación hasta ahora).
	const { mutateAsync: mutateRegistrar, isPending: isLoadingCreate } = useMutation({
		mutationFn: (body: IPreconfirmarOrdenRequest) => {
			setLoader(true);
			return registrarOrdenV1(body);
		},
		onSuccess: (data, variables) => {
			// Fila optimista (guía visual, no indispensable): se arma 100% con datos que el propio
			// formulario ya tiene (variables = el mismo IPreconfirmarOrdenRequest recién enviado) +
			// el numeroOrden/estado que devuelve la API — no depende de ningún payload de SSE, que
			// hoy solo manda una señal de "refresh" sin datos de la orden (ver useOrderSSE.ts). Se
			// pierde sola al refrescar la página (el store no persiste) y se reemplaza sola por la
			// fila real apenas el próximo refetch la traiga, sea la orden ejecutada o rechazada (ver
			// pruneSseOrders en useGetListOrdersTotal.ts) — mismo criterio para ambos casos.
			if (data.data?.numeroOrden) {
				const brokerName = BROKER_CODE_TO_NAME_V1[variables.brokerId] ?? variables.brokerId;
				updateOrderFromSSE({
					type: "",
					orderNumber: data.data.numeroOrden,
					orderType: "",
					securityCode: variables.emisorCodigo,
					clientCode: variables.clienteCodigo,
					clientName: "",
					bursary: "",
					transactionCurrency: "",
					quantityTitles: String(variables.cantidad),
					market: BROKER_TO_MARKET_V1[brokerName.toUpperCase()] ?? "",
					unitPrice: variables.precio !== undefined ? String(variables.precio) : "",
					entryDate: formatDateDDMMYYYY(dayjs().format("YYYY-MM-DD")),
					entryTime: dayjs().format("HH:mm"),
					time: dayjs().format("HH:mm"),
					expirationDate: formatDateDDMMYYYY(variables.fechaVencimiento),
					expirationTime: "",
					marketType: brokerName,
					status: data.data.estado,
					csec11: "",
					flagh: "",
					orderEntryOfficer: "",
					ctia11: "",
					orderStatus: data.data.estado,
					tord11: "",
					flagr11: "",
					crep11: "",
					cmanc11: "",
					mord11: "",
					tip11: "",
					idStatus: "",
					observation: "",
					reason: "",
					reasonDescription: "",
					user: "",
					operation: variables.tipoOrden === "V" ? "Venta" : "Compra",
					// Orden recién creada: todavía no tiene ejecuciones (mismo criterio que usa el propio
					// backend para una orden sin fills, ver CLAUDE.md raíz).
					executedQuantity: "0",
					averagePrice: "0.00",
					isOptimistic: true,
				});
			}
			reset(DEFAULT_VALUES_MANAGE_ORDER);
			setCurrentIssuer(undefined);
			toast.success(data.message);
			modalManageOrder.closeModal();
			// Sin invalidateQueries acá a propósito: la fila optimista de arriba ya deja la orden
			// nueva visible al instante. Forzar un refetch completo acá duplicaría lo que el propio
			// SSE (bandeja_refresh) ya va a disparar cuando la orden se confirme/rechace de verdad
			// (ver useOrderSSE.ts) — este invalidate solo lograba tapar la fila optimista con una
			// recarga de toda la tabla antes de que hiciera falta.
		},
		onError: (error: Error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	// ── Mutation: update existing order (v1, PUT /ordenes/ordenes/{id}) ──────
	const { mutateAsync: mutateActualizar, isPending: isLoadingUpdate } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: IActualizarOrdenRequest }) => {
			setLoader(true);
			return actualizarOrdenV1(id, body);
		},
		onSuccess: (data) => {
			reset(DEFAULT_VALUES_MANAGE_ORDER);
			setCurrentIssuer(undefined);
			toast.success(data.message);
			modalManageOrder.closeModal();
			queryClient.invalidateQueries({ queryKey: ["getListOrdersTotal"] });
		},
		onError: (error: Error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onSubmit = async (data: ManageOrderModalSchema) => {
		if (order) {
			// Edit flow (SBI-196 + PYMS-1750/1751) — endpoint v1 (PREVIEW + CONFIRM), no legacy.
			const cantidadEjecutada = Number(orderDetail?.tituCantAten ?? 0);
			if (Number(data.quantity) < cantidadEjecutada) {
				setError("quantity", {
					type: "manual",
					message: `La cantidad no puede ser menor a lo ya ejecutado (${cantidadEjecutada})`,
				});
				return;
			}

			const actualizarBody = buildActualizarOrdenRequest(data, currentIssuer, isTransmissionActive);
			const confirmData = buildOrderConfirmSummary(data, currentIssuer, true);

			try {
				setLoader(true);
				const preconfirmarResponse = await preconfirmarActualizacion(
					orderDetail!.nroOrdenGen,
					actualizarBody,
				);
				confirmData.warnings = (preconfirmarResponse.data?.advertencias ?? []).map((a) => a.mensaje);
			} catch (error) {
				toast.error((error as Error).message);
				return;
			} finally {
				setLoader(false);
			}

			setConfirmState({ isOpen: true, data: confirmData, pendingPayload: actualizarBody });
			return;
		}

		// New order: preview advertencias (SBI-197/198) y mostrar confirmación (SBI-195 + SBI-193)
		const confirmData = buildOrderConfirmSummary(data, currentIssuer);
		const preconfirmarBody = buildPreconfirmarRequest(data, currentIssuer, isTransmissionActive);

		try {
			setLoader(true);
			const preconfirmarResponse = await preconfirmarOrden(preconfirmarBody);
			confirmData.warnings = (preconfirmarResponse.data?.advertencias ?? []).map((a) => a.mensaje);
		} catch (error) {
			toast.error((error as Error).message);
			return;
		} finally {
			setLoader(false);
		}

		setConfirmState({ isOpen: true, data: confirmData, pendingPayload: preconfirmarBody });
	};

	const handleConfirm = async () => {
		if (!confirmState.pendingPayload) return;
		try {
			if (order) {
				// Editar: endpoint v1 (PUT /ordenes/ordenes/{id}) — nroOrdenGen es el mismo id que
				// usa preconfirmarActualizacion arriba (confirmado igual a orderDetail.nroOrdenGen).
				await mutateActualizar({
					id: orderDetail!.nroOrdenGen,
					body: confirmState.pendingPayload as IActualizarOrdenRequest,
				});
			} else {
				await mutateRegistrar(confirmState.pendingPayload as IPreconfirmarOrdenRequest);
			}
			setConfirmState({ isOpen: false, data: null, pendingPayload: null });
		} catch (_err) {
			setConfirmState((prev) => ({ ...prev, isOpen: false }));
		}
	};

	const handleCancelConfirm = () => {
		setConfirmState({ isOpen: false, data: null, pendingPayload: null });
	};

	// Creación: siempre puede avanzar (no aplica el criterio de "sin cambios"). Edición: solo puede
	// avanzar a confirmación una vez fijado el baseline y con cambios reales respecto a él.
	const hasChanges = !order || (isEditBaselineSet && isDirty);

	return {
		order,
		orderDetail,
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		hasChanges,
		errors,
		watchTypePrice,
		watchTypeValidity,
		watchOrderType,
		watchBroker,
		clientsList,
		isFetchingClients,
		setSearchClient,
		instrumentOptions,
		isFetchingInstruments,
		setSearchInstrument,
		handleSelectInstrument,
		derivedBroker,
		isLoading: isFetchingOrderDetail,
		confirmState,
		handleConfirm,
		handleCancelConfirm,
		// Nombre conservado por compatibilidad con ModalManageOrder.tsx (prop `isLoading` del modal
		// de confirmación) — ahora cubre ambas mutaciones, Crear (legacy) y Editar (v1).
		isLoadingCreate: isLoadingCreate || isLoadingUpdate,
	};
};
