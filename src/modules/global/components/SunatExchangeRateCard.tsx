import { TipoCambioInfo } from "@global/interface/tipo-cambio.interface";

interface SunatExchangeRateCardProps {
	tipoCambioInfo: TipoCambioInfo | null;
	montoOriginal?: string;
	montoConvertido?: string;
	conversionLabel?: string;
	className?: string;
}

const formatTipoCambioValue = (value: unknown) => {
	if (typeof value === 'number' && Number.isFinite(value)) {
		return value.toFixed(3);
	}
	if (typeof value === 'string' && value.trim()) {
		return value;
	}
	return '-';
};

export const SunatExchangeRateCard = ({
	tipoCambioInfo,
	montoOriginal,
	montoConvertido,
	conversionLabel,
	className = '',
}: SunatExchangeRateCardProps) => {
	if (!tipoCambioInfo) {
		return null;
	}

	return (
		<div className={`w-full rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm shadow-sm ${className}`.trim()}>
			<div className='mb-1 font-semibold text-blue-600'>Tipo de Cambio SUNAT</div>
			<div className='grid grid-cols-1 gap-3 min-[520px]:grid-cols-3 min-[520px]:gap-4'>
				<div>
					<span className='text-gray-500'>Fecha:</span>
					<div className='font-semibold text-blue-700'>{tipoCambioInfo.fecha || '-'}</div>
				</div>

				<div>
					<span className='text-gray-500'>Compra:</span>
					<div className='font-semibold text-blue-700'>{formatTipoCambioValue(tipoCambioInfo.compra)}</div>
				</div>

				<div>
					<span className='text-gray-500'>Venta:</span>
					<div className='font-semibold text-blue-700'>{formatTipoCambioValue(tipoCambioInfo.venta)}</div>
				</div>
			</div>

			{montoOriginal && montoConvertido && conversionLabel ? (
				<div className='mt-3 grid grid-cols-1 gap-2 border-t border-blue-200 pt-3 min-[520px]:grid-cols-2'>
					<div>
						<span className='text-gray-500'>Monto operación:</span>
						<div className='font-semibold text-[#14205B]'>{montoOriginal}</div>
					</div>
					<div>
						<span className='text-gray-500'>{conversionLabel}:</span>
						<div className='font-semibold text-[#14205B]'>{montoConvertido}</div>
					</div>
				</div>
			) : null}
		</div>
	);
};