'use client';

import { Checkbox } from "@mui/material";
import { FacturaDesaplicacion } from "../../services/desaplicacion.service";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { WarningIcon } from "@global/icons";
import { ButtonSpinner } from "@ui/Atoms/ButtonSpinner/ButtonSpinner";

interface DesaplicacionWorkbenchProps {
  operation: FacturaDesaplicacion;
  rows: FacturaDesaplicacion[];
  summaryRows: FacturaDesaplicacion[];
  selectedReferences: Set<number>;
  totalSeleccionado: number;
  isLoading: boolean;
  isExecuting: boolean;
  confirmOpen: boolean;
  onBack: () => void;
  onCloseConfirm: () => void;
  onConfirmExecute: () => void;
  onToggle: (referenciaDocumento: number, checked: boolean) => void;
  onToggleAll: (checked: boolean) => void;
  onExecute: () => void;
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = (amount: number, currencyLabel?: string) => {
  const prefix = currencyLabel === 'Dolares' ? '$/' : 'S/';
  return `${prefix}${amountFormatter.format(amount ?? 0)}`;
};

export const DesaplicacionWorkbench = ({
  operation,
  rows,
  summaryRows,
  selectedReferences,
  totalSeleccionado,
  isLoading,
  isExecuting,
  confirmOpen,
  onBack,
  onCloseConfirm,
  onConfirmExecute,
  onToggle,
  onToggleAll,
  onExecute,
}: DesaplicacionWorkbenchProps) => {
  const importeOperacion = Number(operation.importeOperacion ?? 0);
  const monedaOperacion = operation.monedaOperacion ?? operation.moneda;
  const aplicadoVigenteSoles = rows.reduce((total, row) => {
    return row.moneda === 'Soles' ? total + Number(row.importePagado ?? 0) : total;
  }, 0);
  const aplicadoVigenteDolares = rows.reduce((total, row) => {
    return row.moneda === 'Dolares' ? total + Number(row.importePagado ?? 0) : total;
  }, 0);
  // Usar rows (preview del depósito específico), no summaryRows que incluye todos
  // los depósitos con el mismo número de operación y sobreestima el total.
  const aplicadoVigenteOperacion = rows.reduce((total, row) => total + Number(row.importePagado ?? 0), 0);
  const disponible = Math.max(importeOperacion - aplicadoVigenteOperacion, 0);
  const selectableRows = rows;
  const selectedCount = selectableRows.filter((row) => selectedReferences.has(row.referenciaDocumento)).length;
  const allSelected = selectableRows.length > 0 && selectedCount === selectableRows.length;
  const partiallySelected = selectedCount > 0 && selectedCount < selectableRows.length;
  const tableBody = (() => {
    if (isLoading) {
      return (
        <tr>
          <td colSpan={6} className="px-4 py-8 text-center text-sm text-[#5F7190]">
            Cargando detalle de la operación...
          </td>
        </tr>
      );
    }

    if (rows.length === 0) {
      return (
        <tr>
          <td colSpan={6} className="px-4 py-8 text-center text-sm text-[#5F7190]">
            No se encontraron facturas aplicadas para esta operacion.
          </td>
        </tr>
      );
    }

    return rows.map((row) => {
      const maxDesaplicable = Number(row.montoMaximoDesaplicable ?? row.importePagado ?? 0);
      const checked = selectedReferences.has(row.referenciaDocumento);

      return (
        <tr key={`${row.idRegistroPago}-${row.referenciaDocumento}`} className="border-t border-[#E4ECF7]">
          <td className="px-4 py-4 text-center align-top">
            <Checkbox
              size="small"
              checked={checked}
              onChange={(event) => onToggle(row.referenciaDocumento, event.target.checked)}
              slotProps={{
                input: {
                  'aria-label': `Seleccionar factura ${row.factura}`,
                },
              }}
              sx={{
                color: '#1164E7',
                '&.Mui-checked': {
                  color: '#1164E7',
                },
                '& .MuiSvgIcon-root': {
                  fontSize: 20,
                },
              }}
            />
          </td>
          <td className="px-4 py-4 align-top">
            <div className="font-semibold text-[#14205B]">{row.factura}</div>
            <div className="mt-1 text-xs text-[#5F7190]">
              Ref. {row.referenciaDocumento} | {row.fechaAplicacion || '-'}
            </div>
            <div className="mt-1 text-xs text-[#5F7190]">{row.concepto || '-'}</div>
          </td>
          <td className="px-4 py-4 align-top text-sm text-[#23314D]">
            <div>{row.nombreCliente}</div>
            <div className="mt-1 text-xs text-[#5F7190]">{row.codigoCliente}</div>
          </td>
          <td className="px-4 py-4 align-top text-sm text-[#23314D]">
            <div>{row.nombreFideicomiso}</div>
            <div className="mt-1 text-xs text-[#5F7190]">{row.libreria}</div>
          </td>
          <td className="px-4 py-4 text-right text-sm font-medium text-[#23314D]">
            {formatCurrency(Number(row.importePagado ?? 0), row.moneda)}
          </td>
          <td className="px-4 py-4 text-right text-sm font-medium text-[#23314D]">
            {formatCurrency(maxDesaplicable, row.moneda)}
          </td>
        </tr>
      );
    });
  })();

  return (
    <section className="space-y-5">
      <div className="rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(17,100,231,0.05)]">
        <div className="flex flex-col gap-4 border-b border-[#E4ECF7] pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#14205B]"
          >
            {/* <ArrowBackOutlinedIcon sx={{ fontSize: 18 }} /> */}
            <span>Volver a operaciones</span>
          </button>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[#14205B]">
                Desaplicación de la operación {operation.numeroOperacion || '-'}
              </h2>
              <p className="mt-1 text-sm text-[#5F7190]">
                Selecciona las facturas aplicadas que deseas desaplicar. Por ahora la desaplicación toma el importe aplicado completo de cada línea seleccionada.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[14px] bg-[#F5F8FD] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A8BA8]">
                  Importe operación
                </p>
                <p className="mt-1 text-sm font-semibold text-[#23314D]">
                  {formatCurrency(importeOperacion, monedaOperacion)}
                </p>
              </div>
              <div className="rounded-[14px] bg-[#F5F8FD] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A8BA8]">
                  Aplicado vigente
                </p>
                <div className="mt-1 space-y-1 text-sm font-semibold text-[#23314D]">
                  {aplicadoVigenteSoles > 0 ? <p>Soles: {formatCurrency(aplicadoVigenteSoles, 'Soles')}</p> : null}
                  {aplicadoVigenteDolares > 0 ? <p>D&oacute;lares: {formatCurrency(aplicadoVigenteDolares, 'Dolares')}</p> : null}
                  <p>Total en operaci&oacute;n: {formatCurrency(aplicadoVigenteOperacion, monedaOperacion)}</p>
                </div>
              </div>
              <div className="rounded-[14px] bg-[#EAF4FF] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1164E7]">
                  Disponible
                </p>
                <p className="mt-1 text-sm font-semibold text-[#14205B]">
                  {formatCurrency(disponible, monedaOperacion)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 overflow-hidden rounded-[16px] border border-[#D8E6FB]">
            <thead className="bg-[#EFF6FF]">
              <tr className="text-left text-sm font-semibold text-[#14205B]">
                <th className="w-[56px] px-4 py-3 text-center">
                  <div className="flex items-center justify-center">
                    <Checkbox
                      size="small"
                      checked={allSelected}
                      indeterminate={partiallySelected}
                      onChange={(event) => onToggleAll(event.target.checked)}
                      slotProps={{
                        input: {
                          'aria-label': 'Seleccionar todas las facturas para desaplicar',
                        },
                      }}
                      sx={{
                        color: '#1164E7',
                        '&.Mui-checked, &.MuiCheckbox-indeterminate': {
                          color: '#1164E7',
                        },
                        '& .MuiSvgIcon-root': {
                          fontSize: 20,
                        },
                      }}
                    />
                  </div>
                </th>
                <th className="px-4 py-3">N° factura</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Fideicomiso</th>
                <th className="px-4 py-3 text-right">Importe aplicado</th>
                <th className="px-4 py-3 text-right">Max. desaplicable</th>
              </tr>
            </thead>
            <tbody>{tableBody}</tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-[16px] border border-[#E7EEF9] bg-[#F8FBFF] px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A8BA8]">
              Total a desaplicar
            </p>
            <p className="mt-1 text-lg font-semibold text-[#14205B]">
              {formatCurrency(totalSeleccionado, monedaOperacion)}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CustomButton
              type="button"
              variant="outline"
              sizes="md"
              className="w-full sm:w-[180px]"
              onClick={onBack}
              disabled={isExecuting}
            >
              Volver
            </CustomButton>
            <CustomButton
              type="button"
              variant="primary"
              sizes="md"
              className="w-full sm:w-[220px]"
              onClick={onExecute}
              disabled={isLoading || isExecuting || rows.length === 0 || totalSeleccionado <= 0}
            >
              {isExecuting ? 'Procesando...' : 'Desaplicar'}
            </CustomButton>
          </div>
        </div>
      </div>

      <CustomModal open={confirmOpen} onClose={onCloseConfirm} width='720px' className='rounded-[28px] px-8 py-10'>
        <div className='flex flex-col items-center text-center'>
          <WarningIcon className='!text-[72px] !text-[#F04D43]' />
          <h3 className='mt-5 text-[40px] font-semibold leading-none text-[#1C2D6B]'>Confirmar</h3>
          <p className='mt-6 text-[18px] text-[#1C2D6B]'>¿Está seguro que deseas desaplicar?</p>
          <div className='mt-10 grid w-full max-w-[600px] grid-cols-1 gap-5 lg:grid-cols-2'>
            <button
              type='button'
              onClick={onCloseConfirm}
              disabled={isExecuting}
              className='h-[64px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-[18px] font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF] disabled:cursor-not-allowed disabled:opacity-60'
            >
              Cancelar
            </button>
            <button
              type='button'
              onClick={onConfirmExecute}
              disabled={isExecuting}
              className='flex h-[64px] items-center justify-center gap-2 rounded-[14px] bg-[#1164E7] px-6 text-[18px] font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
            >
              {isExecuting ? <ButtonSpinner /> : null}
              <span>{isExecuting ? 'Procesando...' : 'Confirmar'}</span>
            </button>
          </div>
        </div>
      </CustomModal>
    </section>
  );
};