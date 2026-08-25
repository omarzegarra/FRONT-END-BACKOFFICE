'use client';

import { TableRow } from '@mui/material';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { IOrden } from '../../interfaces/response/ordenes.interface';

const TIPO_LABEL: Record<string, string> = {
  M: 'Renta Fija',
  R: 'Reporte',
  S: 'Renta Variable',
};

const TIPO_COLOR: Record<string, string> = {
  M: 'bg-blue-100 text-blue-800',
  R: 'bg-purple-100 text-purple-800',
  S: 'bg-green-100 text-green-800',
};

export const RowOrdenes = ({ orden }: { orden: IOrden }) => {
  const tipoLabel = TIPO_LABEL[orden.tipo] ?? orden.tipo;
  const tipoColor = TIPO_COLOR[orden.tipo] ?? 'bg-gray-100 text-gray-700';
  const esCompra = orden.tipoOperacion === 'C';

  return (
    <TableRow hover>
      <CustomTableCell align='center'>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${tipoColor}`}>
          {tipoLabel}
        </span>
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span className='text-sm'>{orden.fechaIngreso}</span>
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span className='font-mono text-sm font-medium'>{orden.nroOrden}</span>
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${
            esCompra ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
          }`}>
          {esCompra ? 'Compra' : 'Venta'}
        </span>
      </CustomTableCell>
      <CustomTableCell>
        <span className='text-sm font-mono'>{orden.nemonicoNombre || '—'}</span>
      </CustomTableCell>
      <CustomTableCell align='right'>
        <span className='text-sm'>{orden.cantidadTitulos}</span>
      </CustomTableCell>
      <CustomTableCell align='right'>
        <span className='text-sm'>
          {orden.precioUnitario}
          {orden.tipoPrecio ? (
            <span className='ml-1 text-xs text-gray-400'>{orden.tipoPrecio}</span>
          ) : null}
        </span>
      </CustomTableCell>
      <CustomTableCell>
        <span className='text-sm'>{orden.nombreCliente}</span>
        {orden.codCliente ? (
          <div className='text-xs text-gray-400'>Cod: {orden.codCliente}</div>
        ) : null}
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span className='text-sm'>{orden.estado}</span>
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span className={`text-xs font-medium ${orden.moneda === 'SOLES' ? 'text-gray-700' : 'text-emerald-700'}`}>
          {orden.moneda}
        </span>
      </CustomTableCell>
      <CustomTableCell align='center'>
        {orden.firma === 'F' ? (
          <span className='text-green-600 font-bold text-base'>✓</span>
        ) : (
          <span className='text-gray-300'>—</span>
        )}
      </CustomTableCell>
      <CustomTableCell align='center'>
        <span className='text-sm font-mono'>{orden.nroPoliza || '—'}</span>
      </CustomTableCell>
    </TableRow>
  );
};
