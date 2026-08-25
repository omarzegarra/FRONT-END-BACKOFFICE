// Fuente única de label+color para el estado de una orden — compartida entre la bandeja de
// Registrar Órdenes (StatusChip.tsx) y el Visor de Órdenes (BadgeOrderViewerStatus.tsx, módulo
// de Bruno). HU-7 (PYMS-1717, §3.4/CA-06) exige que "Estado Trade" del Visor muestre el mismo
// label y color que la bandeja — antes de esto, cada componente tenía su propia tabla con hex
// ligeramente distintos, incumpliendo ese criterio de aceptación.
//
// Valores confirmados por diseño/Figma (2026-08-19, ver comentario en PYMS-1715 con el detalle
// completo) — reemplazan al texto de §3.4 de esa HU, que describía Cancelada/Rechazada con
// colores distintos (Rosa/Rojo); Figma los define con el mismo color exacto.
//
// El Visor (BadgeOrderViewerStatus.tsx) todavía NO fue migrado a este módulo — sigue con su
// propia tabla (hex viejos) hasta coordinar el cambio con Bruno, dueño de ese componente.
export interface OrderStatusStyle {
	label: string;
	bgColor: string;
	textColor: string;
}

// "Ingresada - NT" / "Cancelada - NT" (orden registrada sin transmisión, ver CLAUDE.md raíz) usan
// el mismo color que su equivalente sin "- NT" — el sufijo es solo informativo, confirmado en el
// mismo comentario de Jira. "Anulada" sigue como alias de "Cancelada" hasta que el backend
// (EstadoOrdenV1Resolver/ListadoService) mande el label correcto de forma consistente. Mismo
// criterio para "Parcialmente ejecutada": el backend (StatusFixEnum/EstadoOrdenV1Resolver) sigue
// mandando ese texto literal hoy (2026-08-19, verificado en código) — se mapea al mismo estilo
// que "Parcial" para no romper la vista mientras no se despliegue el rename en backend.
export const ORDER_STATUS_STYLES: Record<string, OrderStatusStyle> = {
	'Ingresada':              { label: 'Ingresada',              bgColor: '#E7ECFC', textColor: '#0A2996' },
	'Ingresada - NT':         { label: 'Ingresada - NT',         bgColor: '#E7ECFC', textColor: '#0A2996' },
	'En proceso':             { label: 'En proceso',             bgColor: '#E7ECFC', textColor: '#0A2996' },
	'Parcial':                { label: 'Parcial',                bgColor: '#FFF2D9', textColor: '#E39908' },
	'Parcialmente ejecutada': { label: 'Parcial',                bgColor: '#FFF2D9', textColor: '#E39908' },
	'Ejecutada':              { label: 'Ejecutada',              bgColor: '#E6F3EA', textColor: '#007824' },
	'Cancelada':              { label: 'Cancelada',              bgColor: '#FFEBEE', textColor: '#D32F2F' },
	'Cancelada - NT':         { label: 'Cancelada - NT',         bgColor: '#FFEBEE', textColor: '#D32F2F' },
	'Anulada':                { label: 'Cancelada',              bgColor: '#FFEBEE', textColor: '#D32F2F' },
	'Rechazada':              { label: 'Rechazada',              bgColor: '#FFEBEE', textColor: '#D32F2F' },
	'En modificación':        { label: 'En modificación',        bgColor: '#FEF3E6', textColor: '#D37508' },
	'En cancelación':         { label: 'En cancelación',         bgColor: '#F3F4F6', textColor: '#6B7280' },
	// Sin valor confirmado por diseño todavía (Jira PYMS-1715 §3.4 los menciona pero defiere su
	// color a "el catálogo de estados") — se conservan los hex que ya estaban en StatusChip.tsx,
	// sin cambios, hasta que haya una definición real.
	'Expirada':               { label: 'Expirada',               bgColor: '#FFF3E0', textColor: '#E65100' },
	'Pendiente':              { label: 'Pendiente',               bgColor: '#F5F5F5', textColor: '#757575' },
};

export const DEFAULT_ORDER_STATUS_STYLE: OrderStatusStyle = { label: '-', bgColor: '#F5F5F5', textColor: '#757575' };
