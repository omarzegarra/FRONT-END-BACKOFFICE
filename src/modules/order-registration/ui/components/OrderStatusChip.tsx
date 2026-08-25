import { DEFAULT_ORDER_STATUS_STYLE, ORDER_STATUS_STYLES } from '../../const/orderStatusStyles';

// Componente presentacional puro, compartido entre la bandeja de Registrar Órdenes y el Visor de
// Órdenes (HU-7, PYMS-1717 §3.4/CA-06 exige que ambos coincidan) — recibe el label ya resuelto/
// normalizado y solo se encarga del estilo visual. La normalización de estados crudos (el visor
// consume 3 vocabularios distintos: core, FIX español, FIX inglés) sigue siendo responsabilidad
// de cada consumidor, no de este componente.
//
// Medidas confirmadas por Figma (2026-08-19): py-2.5 (10px) / px-4 (16px) — ambos existen en la
// escala estándar de Tailwind, sin overrides en este proyecto — font-medium, text-sm (14px).
// rounded-[5px] y w-[140px] (ancho fijo, no w-fit) quedan como valores arbitrarios porque ninguno
// de los dos tiene una utilidad estándar exacta en la escala de Tailwind. El ancho se ajustó de
// 120px (spec original de Figma) a 140px — 120px no alcanzaba para el label más largo hoy
// ("En modificación", con el padding px-4 existente) — validado visualmente, confirmado 2026-08-19.
interface OrderStatusChipProps {
	status: string;
}

export const OrderStatusChip = ({ status }: OrderStatusChipProps) => {
	const config =
		ORDER_STATUS_STYLES[status] ??
		(status?.trim() ? { ...DEFAULT_ORDER_STATUS_STYLE, label: status } : DEFAULT_ORDER_STATUS_STYLE);

	return (
		<div
			style={{ backgroundColor: config.bgColor, color: config.textColor }}
			className='inline-flex w-[140px] items-center justify-center rounded-[5px] px-4 py-2.5 text-sm font-medium whitespace-nowrap'>
			{config.label}
		</div>
	);
};
