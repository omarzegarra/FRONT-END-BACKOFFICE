export interface IGetListClientsRequest {
	codCliente: string | null;
	nombreCliente: string;
	codUsu: string;
}

export interface IGetListIssuersResponse {
	nemonicoEmpresa: string;
	moneda: string;
	precioMax: string;
	idTipoMercado: string;
	nemonicoTitulo: string;
}

export interface IEmisorV1 {
	id: number;
	nemonico: string;
	nombre: string;
	codigoPais: string;
}

export interface IClienteV1 {
	id: number;
	codigo: string;
	nombre: string;
}

export interface IGetListClientResponse {
	codCliente: string;
	nombres: string;
	tipoCuenta: string;
	rut: string;
	apoderados: ClientRepresentantive[];
}

export interface ClientRepresentantive {
	codApod: string;
	nombres: string;
}

export interface IGetCatalogResponse {
	codigo: string;
	descripcion: string;
}

export interface IOrdersTotalBody {
	fechaEmision: string;
	fechaVencimiento: string;
	codCliente: string;
	priceType: string;
	broker: string;
	nemonico: string;
	estado: string;
	usuario: string;
}

export interface IDeleteApprovalOrderBody {
	usuario: string;
	nroOrdenGen: string;
}

export interface IGetOrderApprovalBody {
	codCliente: string;
	nroOrdenGen: string;
}

export interface IOrderConfirmSummary {
	orderType: 'Compra' | 'Venta';
	symbol: string;
	quantity: string;
	priceLabel: string;
	priceValue: string;
	broker: string;
	vigencia: string;
	warnings?: string[];
}

export interface IOrderDetail {
	bolOpa: boolean;
	nroOrden: string;
	mercado: string;
	linea: string;
	idTipoOrden: string;
	nroPorta: string;
	nroPoliza: string;
	idPais: string;
	idMoneda: string;
	moneda: string;
	idEmisor: string;
	emisor: string;
	idTipoInv: string;
	tipoInv: string;
	titulo: string;
	tituloHist: string;
	codCli: string;
	codCliHist: string;
	nroInver: string;
	idBursatil: string;
	bursatil: string;
	idForOpe: string;
	flagCon: string;
	tituCant: string;
	mvalorMax: string;
	tituCantAten: string;
	fecEmi: string;
	fecVen: string;
	observacion: string;
	idOrden: string;
	orden: string;
	cantDias: string;
	cantDiasHist: string;
	tipoOpe: string;
	idEnti1: string;
	idEnti2: string;
	idEnti3: string;
	hora: string;
	usuario: string;
	funcionario: string;
	nroOpe: string;
	tipoCert: string;
	sitCert: string;
	codAgen: string;
	monedaOpe: string;
	idTipoMerca: string;
	tipoMerca: string;
	nomCli: string;
	nomCliSolo: string;
	codFunc: string;
	direccEmp: string;
	idTipoOrdenWeb: string;
	tipoOrdenWeb: string;
	formaPago: string;
	horEmi: string;
	nomGerente: string;
	nomOperador: string;
	saldosoles: string;
	saldodolar: string;
	codCliRepSelect: string;
	nomCliRep: string;
	codCliRep: string;
	codCliManc: string;
	bolPrincipal: string;
	tipoOrden: string;
	idEstado: string;
	estado: string;
	nroOrdenGen: string;
	idEstMesa: string;
	codSolMot: string;
	idClaseMerca: string;
	claseMerca: string;
	personOrden: string;
	tipoReg: string;
	usuAprob: string;
	usuReg: string;
	fecAprob: string;
	horaAprob: string;
	motModAnu: string;
	nroOrdenVig: string;
	nroPreOrden: string;
	idTipo: string;
	nroConasev: string;
	fecConso: string;
	mtotal: string;
	tituCantHist: string;
	mvalorMaxHist: string;
	sitCertHist: string;
	tituCantOrden: string;
	nroDoc: string;
	desTDoc: string;
	flagHO: string;
	accion: string | null;
	idMotRec: string | null;
	idTipoModi: string | null;
	flagSaldoDisponible: string | null;
	flagStock: string | null;
	mvalorD: string;
	mtasa: string;
	tipoPrecio: string;
	tipoVigencia: string;
	tipoVigenciaDesc: string;
}

/** Body de POST /ordenes/ordenes/buscar (reemplazó al GET /ordenes/ordenes el 2026-07-08). */
export interface IBuscarOrdenesRequest {
	fechaEmision?: string;       // dd/MM/yyyy o yyyy-MM-dd, el backend normaliza
	fechaVencimiento?: string;   // dd/MM/yyyy o yyyy-MM-dd
	codCliente?: string;
	tipoOrden?: string;          // '', 'C' o 'V' (renombrado de tipoOperacion, backend commit 75d1f5b)
	mercado?: string;            // '', '1' (BVL), '2' (Extrabursátil), '3' (Extranjero)
	nemonico?: string;
	estadoIds?: number[];        // catálogo /ordenes/catalogos/estados (1-6)
	brokerIds?: string[];        // códigos de letra del catálogo /ordenes/catalogos/brokers (D/S/V)
	tipoPrecioId?: number;
	page: number;
	size: number;
}

export interface IBuscarOrdenesResponse {
	content: IOrdenResumenV1[];
	totalElements: number;
	totalPages: number;
}

export interface IAdvertenciaDto {
	codigo: string;
	mensaje: string;
}

/**
 * Body de POST /ordenes/ordenes/preconfirmar (RegistrarOrdenRequest, back-office-ordenes-backend).
 *
 * Alineación con order-dma-services (referencia de producción, confirmado 2026-07-30): el
 * contrato de backend ya NO incluye tipoVigenciaId — DMA nunca tuvo ese concepto, solo exige una
 * fecha de vencimiento explícita (`expireTime`), siempre obligatoria, validada únicamente contra
 * "no anterior a hoy" (mismo día es válido, tanto al crear como al editar; sin comparar contra la
 * fecha de emisión). El selector "Tipo de vigencia" (Fecha exacta/Solo hoy) sigue existiendo en el
 * UI por claridad — es 100% frontend, se usa solo para resolver qué fecha mandar (ver
 * resolverFechaVencimiento en format-order-register.ts), nunca viaja en este request.
 *
 * Historial: antes de este cambio, tipoVigenciaId sí viajaba (2=Fecha exacta, 3=Solo hoy, código 1
 * "Días" ya retirado del UI desde la reunión del PO 2026-07-22). cantidadDias se había quitado del
 * contrato en ese mismo rediseño. fechaOperacion se renombró a fechaVencimiento el 2026-07-27
 * (commit 1b8ac02 del backend) y pasó a ser obligatorio para todos los casos.
 */
export interface IPreconfirmarOrdenRequest {
	tipoOrden: 'C' | 'V';
	clienteCodigo: string;
	modalidadOrdenId: number;    // catálogo modalidad-orden: 1=Aplicación web, 3=Escritas
	emisorCodigo: string;        // nemónico
	cantidad: number;
	tipoPrecioId: number;        // 1=Precio de mercado, 2=Precio fijo
	precio?: number;             // solo si tipoPrecioId=2
	fechaVencimiento: string;    // yyyy-MM-dd, siempre obligatorio, debe ser >= hoy
	mercadoOperacionId: number;  // 1=BVL, 2=Extrabursátil, 3=Extranjero
	brokerId: string;            // código de letra de /ordenes/catalogos/brokers
	transmisionActiva: boolean;
	// Opcional desde el 2026-07-31 (commit a077a00 del backend) — si no se manda, el backend genera
	// el UUID (mismo criterio DMA). El frontend ya no lo genera.
	clientOrderId?: string;
}

export interface IPreconfirmarOrdenResponse {
	tipoOrden: 'C' | 'V';
	clienteCodigo: string;
	nemonico: string;
	cantidad: number;
	tipoPrecio: string;
	precio: number;
	broker: string;
	vigencia: string;
	fechaVigencia: string;
	transmisionActiva: boolean;
	tieneAdvertencias: boolean;
	advertencias: IAdvertenciaDto[];
}

/**
 * Body de POST /ordenes/ordenes/{id}/preconfirmar (PREVIEW) y PUT /ordenes/ordenes/{id} (CONFIRM),
 * ambos ActualizarOrdenRequest en back-office-ordenes-backend — mismo shape que
 * IPreconfirmarOrdenRequest, sin los campos de referencia FIX (ver nota abajo).
 *
 * A diferencia de creación, en edición el form ya viene precargado con los códigos reales del
 * backend (ver populate-effect en useModalManageOrder.ts) — no hace falta derivar nada de
 * issuer.codigoPais/nombre de broker, solo parsear a número.
 */
export interface IActualizarOrdenRequest {
	tipoOrden: 'C' | 'V';
	clienteCodigo: string;
	modalidadOrdenId: number;
	emisorCodigo: string;
	cantidad: number;
	tipoPrecioId: number;
	precio?: number;
	// tipoVigenciaId ya no viaja (ver nota en IPreconfirmarOrdenRequest, alineación con
	// order-dma-services) — la inmutabilidad de "tipo de vigencia" al editar queda como
	// comportamiento de UI únicamente (selector deshabilitado en edición), sin validación de
	// backend que la respalde, porque el backend deja de tener ese concepto.
	fechaVencimiento: string;    // yyyy-MM-dd, siempre obligatorio, debe ser >= hoy
	mercadoOperacionId: number;
	brokerId: string;
	transmisionActiva: boolean;
	// clientOrderId/originalClientOrderId ya NO viajan acá (commit c6b2dc8 del backend,
	// 2026-07-31) — el backend los resuelve solo: genera el nuevo (UUID.randomUUID()) y obtiene el
	// original de la cabecera FIX ya persistida (OrderFixHeaderRepository.findCloridByNord). Era el
	// blocker que impedía probar editar con transmisión activa — ya resuelto.
}

export interface IActualizarOrdenResponse {
	idOrden: number;
	numeroOrden: string;
	estado: string;
	fechaRegistro: string;
}

/**
 * Respuesta de POST /ordenes/ordenes (RegistrarOrdenResponse, back-office-ordenes-backend) —
 * CONFIRM de creación (v1). Reemplaza al legacy POST /ordenes/save (migrado 2026-08-03).
 *
 * `estado` viene "En proceso" cuando transmisionActiva=true (async, ADR-005 estilo DMA — el
 * backend publica a FIX y responde antes de persistir; la persistencia real llega después, vía
 * el listener de confirmación FIX) o el label final normal cuando transmisionActiva=false
 * (persistencia síncrona directa). `clientOrderId` es el UUID de correlación con Kafka/FIX,
 * generado por el backend si no se manda uno (ver IPreconfirmarOrdenRequest.clientOrderId).
 */
export interface IRegistrarOrdenResponse {
	idOrden: number;
	clientOrderId?: string;
	numeroOrden: string;
	estado: string;
	fechaRegistro: string;
}

/**
 * Body de PUT /ordenes/ordenes/{id}/anular (AnularOrdenRequest, back-office-ordenes-backend).
 * Migración desde el legacy POST /ordenes/anular-aprobacion (2026-07-30) — alineado a las guardas
 * de negocio nuevas del backend (CancellationGuard: no MARKET, solo NEW/PARTIALLY_FILLED).
 *
 * clientOrderId/originalClientOrderId ya NO viajan acá (commit c6b2dc8 del backend, 2026-07-31) —
 * el backend los resuelve solo (mismo criterio que en IActualizarOrdenRequest).
 *
 * HU-5 (PYMS-1714 §3.5, 2026-08-17): `transmisionActiva` ya no viaja — la vía de anulación se
 * decide 100% server-side según si la orden nació con transmisión (tiene cabecera FIX real), no
 * según el toggle actual de la pantalla. El backend deprecó el campo equivalente
 * (`AnularOrdenRequest.transmisionActiva`); acá directamente se dejó de mandar.
 */
export interface IAnularOrdenRequest {
	motivoAnulacionId: number;   // catálogo /ordenes/catalogos/motivos-anulacion
	comentarioAdicional?: string;
}

/**
 * Respuesta de POST /ordenes/ordenes/{id}/anular/preconfirmar (HU-5 PREVIEW, PYMS-1714 §3.4).
 * Solo warnings de mercado (cerrado/feriado), no bloqueantes — saldo, stock, monto, rango de
 * precio y decimales no aplican a la anulación.
 */
export interface IAnularPreconfirmarResponse {
	tieneAdvertencias: boolean;
	advertencias: IAdvertenciaDto[];
}

/**
 * Respuesta de GET /ordenes/ordenes/{id} (OrdenDetalleDto, back-office-ordenes-backend) — usada
 * por el modal "Detalle de la orden" (ModalDetailOrder.tsx).
 *
 * OJO al migrar desde el legacy (OrdenFullDto): `codigoSab` NO es el equivalente de lo que el
 * modal legacy mostraba como "Código SAB" (eso era `nroOrdenGen`/CSEC11) — `codigoSab` acá
 * duplica `numeroOrden` (NORD11). El campo que preserva el mismo valor que se mostraba antes es
 * `id` (CSEC11), confirmado en vivo el 2026-07-21 contra la orden 377632.
 */
export interface IOrdenDetalleV1 {
	id: number;
	idOrden: number;
	numeroOrden: string;
	codigoCliente: string;
	nombreCliente: string;
	fechaEmision: string;       // ISO LocalDateTime
	fechaVencimiento: string;   // ISO LocalDateTime
	broker: string;
	tipoOrden: 'C' | 'V';
	cantidadSolicitada: number;
	cantidadEjecutada: number;
	emisor: string;
	precio: number;
	precioPromedio: number;
	estadoId: number;
	estado: string;
	statusFix: string | null;
	codigoSab: string;
	mercado: string;
	moneda: string;
	usuario: string;
	// Sin campo de código separado (a diferencia del legacy codFunc) — solo el nombre.
	funcionario: string;
	observaciones: string;
}

export interface IOrdenResumenV1 {
	// Identificador interno (CSEC11) — agregado por Hernando en el commit e54a3f4 ("Ajustes en
	// listados", 2026-07-14). Es la clave que esperan GET/PUT/PATCH /ordenes/ordenes/{id} y el
	// flujo legacy de Ver/Editar/Anular (nroOrdenGen). No confundir con idOrden/numeroOrden, que
	// son el número de orden visible (NORD11), un dato de negocio distinto.
	id: number;
	idOrden: number;
	numeroOrden: string;
	codigoCliente: string;
	// Ya viene resuelto por el backend (OrdenResumenDto.nombreCliente, OrdenesV1Mapper) — no hace
	// falta un GET /ordenes/clientes?texto=... aparte para mostrarlo (ver CLAUDE.md raíz).
	nombreCliente?: string | null;
	fechaEmision: string;       // ISO LocalDateTime, ej. "2026-07-07T10:30:00"
	fechaVencimiento: string;   // ISO LocalDateTime
	broker: string;
	// Renombrado de tipoOperacion (backend commit 75d1f5b, 2026-07-13). Valor real "C"/"V" (letra) —
	// el enum Java serializa por @JsonValue getCodigo(), no por el nombre "COMPRA"/"VENTA".
	// Confirmado en vivo contra /ordenes/ordenes/buscar el 2026-07-13.
	tipoOrden: 'C' | 'V';
	cantidadSolicitada: number;
	cantidadEjecutada: number;
	emisor: string;
	precio: number;
	precioPromedio: number;
	estado: string;
}

/**
 * Señal SSE de refresco de bandeja (OrdenBandejaSseEvent, back-office-ordenes-backend).
 *
 * Los campos de "dato rico" (symbol/side/quantity/.../estadoLabel) son opcionales — recuperados
 * el 2026-08-18 (ver CLAUDE.md raíz) para que el frontend parchee solo la fila de `orderNumber` en
 * vez de refetchear toda la bandeja (ver useOrderSSE.ts). `estadoLabel` viaja ya resuelto a texto
 * desde el backend a propósito (ej. "Ejecutada", "Ingresada - NT") — nunca traducir `status`/
 * `statusFix` (códigos crudos) en este archivo; ese mapeo ya se evitó duplicar una vez.
 * `action: 'REJECTED'` además dispara el toast de rechazo, sin relación con el parcheo de fila.
 */
export interface IOrdenBandejaSseEvent {
	refresh: boolean;
	eventId?: string | null;
	orderNumber?: number | null;
	action?: 'CREATE' | 'UPDATE' | 'DELETE' | 'REJECTED' | null;
	occurredOn?: string | null;
	symbol?: string | null;
	side?: string | null;
	quantity?: number | null;
	cumulativeQuantity?: number | null;
	price?: number | null;
	currency?: string | null;
	status?: string | null;
	statusFix?: string | null;
	/** Label ya resuelto (ver comentario de arriba) — `null` si el evento no cambia el estado. */
	estadoLabel?: string | null;
	countryCode?: string | null;
	/** Motivo real del rechazo (FIX tag 58) — solo presente cuando `action === 'REJECTED'`. */
	rejectMessage?: string | null;
}

/**
 * Item de respuesta de POST /ordenes/ordenes/masivo/preconfirmar (PreconfirmarMasivoItem,
 * back-office-ordenes-backend) — HU-6 Registro Masivo (PYMS-1716).
 *
 * El endpoint devuelve un array plano (`GenericResponse<List<PreconfirmarMasivoItem>>`), sin
 * contadores — "Filas válidas"/"Filas con observación" (CA-05) se calculan en cliente contando
 * `tieneAdvertencias`.
 *
 * `fila`/`exitoso`/`mensaje` (2026-08-21): existen en el DTO real del backend
 * (`PreconfirmarMasivoItem.java`) desde siempre, pero no estaban en esta interfaz — sin ellos no
 * había forma de distinguir, en el preview, una fila que falló la primera capa de validación
 * (CA-02, ej. "brokerId: código inválido") de una fila válida. `ValidacionCell` solo miraba
 * `tieneAdvertencias`, así que una fila con `exitoso:false` se pintaba con el mismo check verde
 * que una fila 100% válida — el error recién se descubría al confirmar el lote completo.
 */
export interface IPreconfirmarMasivoItem {
	fila: number;
	exitoso: boolean;
	/** Mensaje del backend, formato "<campo>: <detalle>" cuando exitoso=false; "OK" si exitoso. */
	mensaje: string;
	codigoCliente: string;
	broker: string;
	tipoOrden: 'C' | 'V';
	cantidad: number;
	emisor: string;
	precio: number;
	tieneAdvertencias: boolean;
	// RETRACTADO (2026-08-21) — estaba tipado como string[], pero el backend manda
	// List<AdvertenciaDto> ({codigo, mensaje}), igual que IPreconfirmarOrdenResponse.advertencias.
	// Con el tipo viejo, ValidacionCell (ModalMassRegistration.tsx) renderizaba el objeto completo
	// dentro de un <p> -> "Objects are not valid as a React child" al abrir el tooltip
	// ("Application error" en el navegador).
	advertencias: IAdvertenciaDto[];
}

/** Fila de resultado de POST /ordenes/ordenes/masivo (RegistroMasivoItemDto, CONFIRM del lote). */
export interface IRegistroMasivoItem {
	fila: number;          // número de fila en el Excel (1 = cabecera)
	exitoso: boolean;
	mensaje: string;
	idOrden?: number;
	numeroOrden?: string;
	clienteCodigo?: string;
	emisorCodigo?: string;
	// Estado inicial real ("Ingresada"/"En proceso", según transmisionActiva) — agregado
	// 2026-08-21 (back-office-ordenes-backend, RegistroMasivoItemDto). Sin esto no había forma de
	// saber el estado real de una fila recién confirmada para mostrarla como fila optimista.
	estado?: string;
}

/** Respuesta de POST /ordenes/ordenes/masivo (RegistroMasivoResponse, CONFIRM del lote, CA-08). */
export interface IRegistroMasivoResponse {
	total: number;
	exitosos: number;
	fallidos: number;
	resultados: IRegistroMasivoItem[];
}