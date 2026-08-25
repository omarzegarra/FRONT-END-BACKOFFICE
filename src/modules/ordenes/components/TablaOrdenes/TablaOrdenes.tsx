'use client';

import { CircularProgress, Table, TableBody, TableRow } from '@mui/material';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { useOrdenesStore } from '../../store/useOrdenesStore';
import { useOrdenesQuery } from '../../hooks/useOrdenesQuery';
import { RowOrdenes } from './RowOrdenes';

const COLUMNS = [
  { id: 'tipo',      label: 'Tipo',       width: 110 },
  { id: 'fecha',     label: 'Fecha',      width: 95  },
  { id: 'nroOrden',  label: 'N° Orden',   width: 90  },
  { id: 'op',        label: 'Operación',  width: 85  },
  { id: 'nemonico',  label: 'Nemónico',   width: 160 },
  { id: 'cantidad',  label: 'Cantidad',   width: 90  },
  { id: 'precio',    label: 'Precio',     width: 110 },
  { id: 'cliente',   label: 'Cliente',    width: 200 },
  { id: 'estado',    label: 'Estado',     width: 100 },
  { id: 'moneda',    label: 'Moneda',     width: 85  },
  { id: 'firma',     label: 'Firma',      width: 65  },
  { id: 'poliza',    label: 'N° Póliza',  width: 90  },
];

export const TablaOrdenes = () => {
  const { bodyRequest, urlParams, setUrlParams, hasSearched } = useOrdenesStore();
  const { ordenes, isFetching, totalPages, totalElements } = useOrdenesQuery({
    bodyRequest,
    page: urlParams.page,
    size: urlParams.size,
    enabled: hasSearched,
  });

  return (
    <div className='space-y-4'>
      <div className='bg-white rounded-xl w-full overflow-hidden'>
        <div className='overflow-x-auto'>
          {isFetching ? (
            <div className='flex justify-center items-center py-10'>
              <CircularProgress size={36} />
            </div>
          ) : (
            <Table size='small' className='border border-[#E7E8EB]'>
              <CustomTableHead>
                <TableRow>
                  {COLUMNS.map((col) => (
                    <CustomTableCell key={col.id} align='center' width={col.width}>
                      <span className='text-sm font-semibold'>{col.label}</span>
                    </CustomTableCell>
                  ))}
                </TableRow>
              </CustomTableHead>
              <TableBody>
                {!hasSearched ? (
                  <TableRow>
                    <CustomTableCell colSpan={COLUMNS.length} align='center'>
                      <span className='text-base text-gray-400 py-8 block'>
                        Use los filtros para buscar órdenes
                      </span>
                    </CustomTableCell>
                  </TableRow>
                ) : ordenes.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={COLUMNS.length} align='center'>
                      <span className='text-base text-gray-500 py-8 block'>
                        No se encontraron órdenes con los filtros seleccionados
                      </span>
                    </CustomTableCell>
                  </TableRow>
                ) : (
                  ordenes.map((orden, idx) => (
                    <RowOrdenes key={`${orden.nroOrden}-${idx}`} orden={orden} />
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </div>

        {ordenes.length > 0 && (
          <div className='flex justify-between items-center px-4 py-3 border-t border-gray-100'>
            <TotalElementSelect
              totalElement={totalElements}
              setUrlParams={setUrlParams}
              size={urlParams.size}
            />
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={setUrlParams}
              pageParams={urlParams.page}
            />
          </div>
        )}
      </div>
    </div>
  );
};
