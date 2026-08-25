'use client';

import { useQuery } from "@tanstack/react-query";
import { DepositCurrentDetailDocument } from "../interfaces/response/deposit-current-detail.interface";
import { UnidentifiedBankDeposit } from "../interfaces/response/unidentified-bank-deposit.interface";
import { getDepositCurrentDetail } from "../services/payment-application.service";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface PaymentApplicationDepositDetailsModalProps {
	open: boolean;
	onClose: () => void;
	deposit: UnidentifiedBankDeposit | null;
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const formatAmount = (moneda: string | null | undefined, value: number | null | undefined) => {
	const amount = value ?? 0;
	const prefix = moneda === 'Soles' || moneda === 'SOL' ? 'S/' : '$';
	return `${prefix}${amountFormatter.format(amount)}`;
};

const formatAmountByCodigo = (codigoMoneda: number | null | undefined, value: number | null | undefined) => {
	const amount = value ?? 0;
	const prefix = codigoMoneda === 1 ? 'S/' : '$';
	return `${prefix}${amountFormatter.format(amount)}`;
};

const isMixedCurrency = (codigoMonedaDoc: number | null, codigoMonedaOp: number | null) =>
	codigoMonedaDoc != null && codigoMonedaOp != null && codigoMonedaDoc !== codigoMonedaOp;

const OrigenBadge = ({ origen }: { origen: string | null }) => {
	if (!origen) return null;
	const isDirecto = origen === 'Directo';
	return (
		<span
			className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
				isDirecto
					? 'bg-[#EBF3FF] text-[#1164E7]'
					: 'bg-[#F3EEFF] text-[#7C3AED]'
			}`}
		>
			{isDirecto ? 'Directo' : 'Devolución'}
		</span>
	);
};

const DocumentoImporte = ({
	item,
	codigoMonedaOp,
	monedaOp,
}: {
	item: DepositCurrentDetailDocument;
	codigoMonedaOp: number | null;
	monedaOp: string | null;
}) => {
	const mixed = isMixedCurrency(item.codigoMonedaDocumento, codigoMonedaOp);
	const hasTc = mixed && item.tipoCambioUsado != null && item.tipoCambioUsado > 0;

	return (
		<div className='text-right'>
			<div className='font-medium'>{formatAmount(monedaOp, item.importeAplicadoVigente)}</div>
			{mixed && (
				<div className='text-xs text-[#5F7190]'>
					{formatAmountByCodigo(item.codigoMonedaDocumento, item.importeDocumentoMonedaOriginal)}
					{hasTc && (
						<span className='ml-1'>
							× {amountFormatter.format(item.tipoCambioUsado ?? 0)} TC
						</span>
					)}
				</div>
			)}
		</div>
	);
};

export const PaymentApplicationDepositDetailsModal = ({
	open,
	onClose,
	deposit,
}: PaymentApplicationDepositDetailsModalProps) => {
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ['payment-application-detail', deposit?.idRegistro],
		queryFn: async () => getDepositCurrentDetail({ idRegistro: deposit!.idRegistro }),
		enabled: open && !!deposit?.idRegistro,
		staleTime: 1000 * 30,
	});

	useEffect(() => {
		if (!isError) {
			return;
		}

		const message =
			error instanceof Error
				? error.message
				: 'No fue posible obtener el detalle actual del deposito.';
		toast.error(message);
	}, [error, isError]);

	if (!deposit) {
		return null;
	}

	const detail = data;
	const moneda = detail?.moneda ?? deposit.moneda;
	const clienteActual = detail?.clientePrincipalTexto?.trim() || '-';
	const hasDevolucion = detail?.facturasVigentes?.some((f) => f.origenAplicacion === 'Devolucion');

	return (
		<CustomModal open={open} onClose={onClose} width='980px' className='rounded-[24px] p-0'>
			<div className='px-8 py-8'>
				<button
					type='button'
					onClick={onClose}
					className='absolute right-4 top-4 inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#14205B] text-[#14205B] transition hover:bg-[#F5F8FF]'
				>
					<span className='text-[22px] font-semibold leading-none'>x</span>
				</button>

				<h2 className='pr-14 text-[26px] font-semibold text-[#14205B]'>Detalle del depósito</h2>

				<div className='mt-8 grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2'>
					<div>
						<p className='text-sm text-[#5F7190]'>Fecha operación</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{detail?.fechaDeposito ?? deposit.fechaDeposito}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Nro. de operación</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{detail?.numeroOperacion ?? deposit.numeroOperacion ?? '-'}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Banco</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{detail?.nombreBanco ?? deposit.nombreBanco}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Moneda</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{moneda}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Cuenta</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{detail?.cuenta ?? deposit.cuenta}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Importe operación</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>
							{formatAmount(moneda, detail?.importeOperacion ?? deposit.importeDepositado)}
						</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Estado actual</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{detail?.estadoProceso ?? deposit.estadoProceso ?? '-'}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Cliente actual</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>{clienteActual}</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Importe aplicado vigente</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>
							{formatAmount(moneda, detail?.importeAplicadoVigente)}
						</p>
					</div>
					<div>
						<p className='text-sm text-[#5F7190]'>Saldo disponible actual</p>
						<p className='text-[20px] font-semibold text-[#14205B]'>
							{formatAmount(moneda, detail?.saldoDisponibleActual ?? deposit.saldoDisponibleOperacion)}
						</p>
					</div>
				</div>

				<div className='mt-8 rounded-[18px] border border-[#D9E5F6] bg-white'>
					<div className='border-b border-[#D9E5F6] px-5 py-4'>
						<h3 className='text-lg font-semibold text-[#14205B]'>Documentos aplicados vigentes</h3>
						<p className='text-sm text-[#5F7190]'>
							Aplicaciones vigentes de la operación.
							{hasDevolucion && (
								<span className='ml-2'>
									<span className='inline-block rounded-full bg-[#EBF3FF] px-2 py-0.5 text-xs font-semibold text-[#1164E7]'>Directo</span>
									{' = pagado desde el depósito. '}
									<span className='inline-block rounded-full bg-[#F3EEFF] px-2 py-0.5 text-xs font-semibold text-[#7C3AED]'>Devolución</span>
									{' = pagado via saldo a favor.'}
								</span>
							)}
						</p>
					</div>
					{isLoading ? (
						<div className='px-5 py-6 text-sm text-[#5F7190]'>Cargando detalle actual...</div>
					) : !detail?.facturasVigentes?.length ? (
						<div className='px-5 py-6 text-sm text-[#5F7190]'>Sin documentos aplicados vigentes.</div>
					) : (
						<div className='max-h-[360px] overflow-auto'>
							<table className='min-w-full border-collapse'>
								<thead className='sticky top-0 bg-[#F5F8FF] text-left text-xs font-semibold uppercase text-[#5F7190]'>
									<tr>
										<th className='px-4 py-3'>Origen</th>
										<th className='px-4 py-3'>Cliente</th>
										<th className='px-4 py-3'>Fideicomiso</th>
										<th className='px-4 py-3'>Documento</th>
										<th className='px-4 py-3'>F. emisión</th>
										<th className='px-4 py-3'>F. aplicación</th>
										<th className='px-4 py-3 text-right'>Importe</th>
									</tr>
								</thead>
								<tbody>
									{detail.facturasVigentes.map((item) => (
										<tr
											key={`${item.referenciaDocumento}-${item.numeroDocumento}-${item.origenAplicacion}`}
											className='border-t border-[#EEF3FA] text-sm text-[#14205B]'
										>
											<td className='px-4 py-3'>
												<OrigenBadge origen={item.origenAplicacion} />
											</td>
											<td className='px-4 py-3'>
												<div className='font-medium'>{item.nombreCliente ?? '-'}</div>
												<div className='text-xs text-[#5F7190]'>{item.codigoCliente ?? '-'}</div>
											</td>
											<td className='px-4 py-3'>
												<div>{item.nombreFideicomiso ?? '-'}</div>
												<div className='text-xs text-[#5F7190]'>{item.libreria?.trim() || '-'}</div>
											</td>
											<td className='px-4 py-3'>
												<div className='font-medium'>{item.tipoDocumento} {item.numeroDocumento}</div>
												<div className='text-xs text-[#5F7190]'>Ref. {item.referenciaDocumento ?? '-'}</div>
											</td>
											<td className='px-4 py-3'>{item.fechaEmision ?? '-'}</td>
											<td className='px-4 py-3'>{item.fechaAplicacion ?? '-'}</td>
											<td className='px-4 py-3'>
												<DocumentoImporte
													item={item}
													codigoMonedaOp={detail.codigoMoneda}
													monedaOp={moneda}
												/>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>

				<div className='mt-10 flex justify-end'>
					<button
						type='button'
						onClick={onClose}
						className='inline-flex h-[48px] items-center justify-center rounded-[12px] border border-[#1164E7] px-8 text-base font-semibold text-[#1164E7] transition hover:bg-[#F5F8FF]'
					>
						Cerrar
					</button>
				</div>
			</div>
		</CustomModal>
	);
};