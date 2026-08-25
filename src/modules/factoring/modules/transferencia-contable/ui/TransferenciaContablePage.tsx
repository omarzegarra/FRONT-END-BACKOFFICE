'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useController, useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Table,
  TableBody,
  TableRow,
} from '@mui/material';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { EyeIconNew, SearchIcon, SendSquareIcon } from '@global/icons';
import { FuenteCambioTitularidad, HistorialCambioTitularidad } from '../interfaces/cambio-titularidad.interface';
import {
  listarFuenteCambioTitularidad,
  buscarCambioTitularidadPorRegistros,
  ejecutarCambioTitularidad,
  obtenerHistorialCambioTitularidad,
  PageResponse,
} from '../services/transferencia-contable.service';

const COLS = ['', 'N° Registro', 'Fecha', 'RUC Proveedor', 'Cliente Anterior', 'Cliente Actual', 'N° Documento', 'ISIN', 'Envíos a Cavali', 'Errores', ''];

const ESTADO_CONFIG: Record<string, { label: string; bg: string; color: string }> = {
  '0': { label: 'Pendiente',     bg: '#fef9c3', color: '#854d0e' },
  '1': { label: 'Procesado',     bg: '#dcfce7', color: '#166534' },
  '2': { label: 'En proceso',    bg: '#dbeafe', color: '#1e40af' },
  '3': { label: 'Error interno', bg: '#ffedd5', color: '#9a3412' },
  '4': { label: 'Error',         bg: '#fee2e2', color: '#991b1b' },
};

const EstadoBadge = ({ estado }: { estado: string | null }) => {
  const key = estado?.trim() ?? '';
  if (!key) return <span className='text-xs text-gray-400'>Nuevo</span>;
  const cfg = ESTADO_CONFIG[key];
  const label = cfg?.label ?? key;
  const style = cfg
    ? { backgroundColor: cfg.bg, color: cfg.color }
    : { backgroundColor: '#f3f4f6', color: '#4b5563' };
  return (
    <span className='text-xs font-semibold px-2 py-0.5 rounded-full' style={style}>
      {label}
    </span>
  );
};

const formatFecha = (iso: string | null) => {
  if (!iso) return '—';
  let d: Date;
  if (Array.isArray(iso)) {
    const [y, m, day, h, min, s] = iso as unknown as number[];
    d = new Date(y, m - 1, day, h, min, s);
  } else {
    d = new Date(iso);
  }
  if (isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
};

const parseNregistros = (text: string): number[] => {
  return text
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter((s) => /^\d+$/.test(s))
    .map(Number);
};

interface FilterForm {
  fecha: string | null;
  isin: string;
  listaRegistros: string;
}

interface QueryParams {
  page: number;
  size: number;
  fecha: string;
  isin: string;
}

interface HistorialModal {
  nreg10: number;
  items: HistorialCambioTitularidad[] | null;
  loading: boolean;
  page: number;
  pageSize: number;
}

const ChipTextarea = ({
  name,
  label,
  control,
}: {
  name: string;
  label: string;
  control: any;
}) => {
  const { field } = useController({ name, control });
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const chips = parseNregistros(field.value ?? '');

  const commit = (text: string) => {
    const newNums = parseNregistros(text);
    if (newNums.length === 0) { setInputVal(''); return; }
    const existing = new Set(parseNregistros(field.value ?? ''));
    newNums.forEach((n) => existing.add(n));
    field.onChange([...existing].join(', '));
    setInputVal('');
  };

  const removeChip = (n: number) => {
    field.onChange(parseNregistros(field.value ?? '').filter((x) => x !== n).join(', '));
  };

  return (
    <div className='flex flex-col gap-1 flex-1 min-w-[200px]'>
      <label className='text-xs text-gray-600 font-medium'>{label}</label>
      <div
        className='border border-gray-300 rounded-lg px-2 pt-2 pb-1 flex flex-wrap gap-1.5 min-h-[72px] cursor-text focus-within:border-blue-500 bg-white transition-colors'
        onClick={() => inputRef.current?.focus()}>
        {chips.map((n) => (
          <Chip
            key={n}
            label={n}
            size='small'
            onDelete={() => removeChip(n)}
            sx={{ fontSize: '11px', height: '22px' }}
          />
        ))}
        <input
          ref={inputRef}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit(inputVal); }
            else if (e.key === 'Backspace' && inputVal === '' && chips.length > 0) removeChip(chips[chips.length - 1]);
          }}
          onPaste={(e) => { e.preventDefault(); commit(e.clipboardData.getData('text')); }}
          onBlur={() => { if (inputVal.trim()) commit(inputVal); }}
          placeholder={chips.length === 0 ? 'Ej: 123456, 789012' : ''}
          className='border-none outline-none flex-1 min-w-[140px] text-sm bg-transparent py-0.5'
        />
      </div>
      {chips.length > 0 && (
        <span className='text-xs text-gray-400'>{chips.length} registro{chips.length !== 1 ? 's' : ''}</span>
      )}
    </div>
  );
};

export const TransferenciaContablePage = () => {
  const { control, watch, getValues, reset } = useForm<FilterForm>({
    defaultValues: { fecha: null, isin: '', listaRegistros: '' },
  });

  const listaRegistrosValue = watch('listaRegistros');
  const isinValue = watch('isin');
  const fechaValue = watch('fecha');
  const usandoLista = listaRegistrosValue.trim().length > 0;
  const hasActiveFilters = !!fechaValue || !!isinValue.trim() || !!listaRegistrosValue.trim();

  const [query, setQuery] = useState<QueryParams | null>(null);
  const [pagedResult, setPagedResult] = useState<PageResponse<FuenteCambioTitularidad> | null>(null);
  const [listaResult, setListaResult] = useState<FuenteCambioTitularidad[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [historialModal, setHistorialModal] = useState<HistorialModal | null>(null);

  const records: FuenteCambioTitularidad[] = usandoLista ? listaResult : (pagedResult?.content ?? []);
  const totalPages = pagedResult?.totalPages ?? 0;
  const totalElements = pagedResult?.totalElements ?? 0;

  const fetchPage = useCallback(async (params: QueryParams) => {
    setIsFetching(true);
    try {
      const data = await listarFuenteCambioTitularidad(
        params.page, params.size, params.fecha,
        params.isin || undefined,
      );
      setPagedResult(data);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al obtener los registros');
    } finally {
      setIsFetching(false);
    }
  }, []);

  useEffect(() => { if (query) fetchPage(query); }, [query, fetchPage]);

  const handleBuscar = useCallback(async () => {
    setSelected(new Set());
    const { fecha, isin, listaRegistros } = getValues();
    const fechaISO = fecha ?? '';
    if (usandoLista) {
      const nregistros = parseNregistros(listaRegistros);
      if (nregistros.length === 0) { toast.warning('No se encontraron números de registro válidos'); return; }
      setIsFetching(true);
      try {
        const data = await buscarCambioTitularidadPorRegistros(nregistros);
        setListaResult(data);
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : 'Error al buscar los registros');
      } finally { setIsFetching(false); }
    } else {
      setQuery({ page: 0, size: query?.size ?? 10, fecha: fechaISO, isin });
    }
  }, [getValues, usandoLista, query?.size]);

  const handlePageChange = (page: number) => setQuery(prev => prev ? { ...prev, page: page - 1 } : null);
  const handleSizeChange = (size: number) => setQuery(prev => prev ? { ...prev, size, page: 0 } : null);

  const allPageSelected = records.length > 0 && records.every((r) => selected.has(r.nreg10));
  const somePageSelected = records.some((r) => selected.has(r.nreg10));

  const toggleAll = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allPageSelected) records.forEach((r) => next.delete(r.nreg10));
      else records.forEach((r) => next.add(r.nreg10));
      return next;
    });
  };

  const toggleRow = (r: FuenteCambioTitularidad) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(r.nreg10) ? next.delete(r.nreg10) : next.add(r.nreg10);
      return next;
    });
  };

  const handleVerHistorial = async (e: React.MouseEvent, r: FuenteCambioTitularidad) => {
    e.stopPropagation();
    setHistorialModal({ nreg10: r.nreg10, items: null, loading: true, page: 0, pageSize: 5 });
    try {
      const items = await obtenerHistorialCambioTitularidad(r.nreg10);
      setHistorialModal({ nreg10: r.nreg10, items, loading: false, page: 0, pageSize: 5 });
    } catch {
      setHistorialModal({ nreg10: r.nreg10, items: [], loading: false, page: 0, pageSize: 5 });
      toast.error('Error al cargar el historial');
    }
  };

  const { mutate: enviar, isPending: isEnviando } = useMutation({
    mutationFn: () => ejecutarCambioTitularidad([...selected]),
    onSuccess: () => {
      toast.success('Cambio de titularidad ejecutado correctamente');
      setSelected(new Set());
      if (usandoLista) handleBuscar();
      else if (query) fetchPage(query);
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Error al ejecutar el cambio de titularidad';
      toast.error(msg);
    },
  });

  const handleLimpiar = () => {
    reset({ fecha: null, isin: '', listaRegistros: '' });
    setPagedResult(null);
    setListaResult([]);
  };

  return (
    <div className='flex flex-col gap-4'>
      {/* Filtros */}
      <div className='bg-white rounded-xl p-4 flex flex-wrap items-end gap-4'>
        {!usandoLista && (
          <>
            <CustomDatePicker name='fecha' label='Fecha:' control={control} width='160px' />
            <CustomInput name='isin' label='ISIN:' control={control} width='180px' placeholder='Ej: PE0000000001' />
          </>
        )}
        <ChipTextarea
          name='listaRegistros'
          label='Lista de N° Registros:'
          control={control}
        />

        <div className='flex flex-wrap gap-2 items-end'>
          <CustomButton variant='primary' sizes='sm' onClick={handleBuscar} disabled={isFetching}>
            {isFetching ? (
              <CircularProgress sx={{ color: 'white' }} size='18px' />
            ) : (
              <>
                <SearchIcon sx={{ fontSize: '17px', color: 'white' }} />
                Buscar
              </>
            )}
          </CustomButton>

          {hasActiveFilters && (
            <CustomButton variant='outline' sizes='sm' onClick={handleLimpiar}>
              Limpiar
            </CustomButton>
          )}

          <CustomButton
            variant='success'
            sizes='sm'
            onClick={() => enviar()}
            disabled={isEnviando || selected.size === 0}>
            {isEnviando ? (
              <CircularProgress sx={{ color: 'white' }} size='18px' />
            ) : (
              <>
                <SendSquareIcon sx={{ fontSize: '17px', color: 'white' }} />
                {selected.size > 0 ? `Enviar (${selected.size})` : 'Enviar'}
              </>
            )}
          </CustomButton>
        </div>
      </div>

      {/* Tabla */}
      <div className='bg-white rounded-xl overflow-hidden'>
        <div className='overflow-x-auto'>
          <Table size='small' className='border border-[#E7E8EB]'>
            <CustomTableHead>
              <TableRow>
                <CustomTableCell align='center' padding='checkbox'>
                  <CustomCheckbox
                    checked={allPageSelected}
                    indeterminate={somePageSelected && !allPageSelected}
                    onChange={toggleAll}
                  />
                </CustomTableCell>
                {COLS.slice(1).map((col, i) => (
                  <CustomTableCell key={i} align='center'>
                    {col}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            <TableBody>
              {isFetching ? (
                <TableRow>
                  <CustomTableCell colSpan={COLS.length} align='center'>
                    <CircularProgress size={28} className='my-4' />
                  </CustomTableCell>
                </TableRow>
              ) : records.length === 0 ? (
                <TableRow>
                  <CustomTableCell colSpan={COLS.length} align='center'>
                    <span className='text-sm text-gray-400 py-6 block'>
                      {query === null && !usandoLista
                        ? 'Presiona Buscar para cargar datos.'
                        : 'No hay registros que coincidan con los filtros.'}
                    </span>
                  </CustomTableCell>
                </TableRow>
              ) : (
                records.map((r) => (
                  <TableRow
                    key={r.nreg10}
                    onClick={() => toggleRow(r)}
                    className={`cursor-pointer ${selected.has(r.nreg10) ? 'bg-skyblue-150' : 'bg-white'}`}>
                    <CustomTableCell align='center' padding='checkbox'>
                      <CustomCheckbox
                        checked={selected.has(r.nreg10)}
                        onChange={() => toggleRow(r)}
                      />
                    </CustomTableCell>
                    <CustomTableCell align='center'>{r.nreg10}</CustomTableCell>
                    <CustomTableCell align='center'>
                      {r.dia != null ? `${String(r.dia).padStart(2,'0')}/${String(r.mes).padStart(2,'0')}/${r.anio}` : '—'}
                    </CustomTableCell>
                    <CustomTableCell align='center'>{r.rcpro01 || '—'}</CustomTableCell>
                    <CustomTableCell align='center'>{r.clienteAnterior || '—'}</CustomTableCell>
                    <CustomTableCell align='center'>{r.nombreDestinatario || '—'}</CustomTableCell>
                    <CustomTableCell align='center'>{r.numdoc01 || '—'}</CustomTableCell>
                    <CustomTableCell align='center'>{r.isin01 || '—'}</CustomTableCell>
                    <CustomTableCell align='center'>
                      <span className='text-sm text-gray-700'>{r.cantidadEnvios ?? 0}</span>
                    </CustomTableCell>
                    <CustomTableCell align='center'>
                      <span className={`text-sm font-medium ${(r.cantidadErrores ?? 0) > 0 ? 'text-red-500' : 'text-gray-400'}`}>
                        {r.cantidadErrores ?? 0}
                      </span>
                    </CustomTableCell>
                    <CustomTableCell align='center' padding='checkbox'>
                      <IconButton
                        size='small'
                        onClick={(e) => handleVerHistorial(e, r)}
                        title='Ver historial de envíos'>
                        <EyeIconNew sx={{ fontSize: '18px', color: '#64748b' }} />
                      </IconButton>
                    </CustomTableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {!usandoLista && totalElements > 0 && (
          <div className='flex justify-between items-center px-4 py-3 border-t border-gray-100'>
            <TotalElementSelect
              totalElement={totalElements}
              setUrlParams={({ size }) => handleSizeChange(size as number)}
              size={query?.size ?? 10}
            />
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={({ page: p }) => handlePageChange(p as number)}
              pageParams={(query?.page ?? 0) + 1}
            />
          </div>
        )}
      </div>

      {/* Modal historial de envíos */}
      <Dialog
        open={historialModal !== null}
        onClose={() => setHistorialModal(null)}
        maxWidth='lg'
        fullWidth>
        <DialogTitle className='text-sm font-semibold'>
          Historial de envíos — N° Registro {historialModal?.nreg10}
        </DialogTitle>
        <DialogContent className='!p-0'>
          {historialModal?.loading ? (
            <div className='flex justify-center py-6'>
              <CircularProgress size={28} />
            </div>
          ) : (
            <>
              <div className='overflow-x-auto'>
                <Table size='small' className='border border-[#E7E8EB]'>
                  <CustomTableHead>
                    <TableRow>
                      {['N° Lote', 'Cliente Anterior', 'Estado', 'Fecha Envío', 'Respuesta'].map((col) => (
                        <CustomTableCell key={col} align='center'>{col}</CustomTableCell>
                      ))}
                    </TableRow>
                  </CustomTableHead>
                  <TableBody>
                    {historialModal?.items?.length === 0 ? (
                      <TableRow>
                        <CustomTableCell colSpan={5} align='center'>
                          <span className='text-sm text-gray-400 py-6 block'>No hay registros de envío.</span>
                        </CustomTableCell>
                      </TableRow>
                    ) : (
                      historialModal?.items
                        ?.slice(
                          historialModal.page * historialModal.pageSize,
                          (historialModal.page + 1) * historialModal.pageSize,
                        )
                        .map((item) => (
                          <TableRow key={item.idCambioTitularidad} className='bg-white'>
                            <CustomTableCell align='center'>{item.idLote ?? '—'}</CustomTableCell>
                            <CustomTableCell align='center'>{item.rutHolder || '—'}</CustomTableCell>
                            <CustomTableCell align='center'>
                              <EstadoBadge estado={item.estado} />
                            </CustomTableCell>
                            <CustomTableCell align='center'>{formatFecha(item.fechaEnvio)}</CustomTableCell>
                            <CustomTableCell align='left'>
                              {item.respuesta ? (
                                <span className='text-gray-700 whitespace-pre-wrap break-words max-h-24 overflow-y-auto block'>
                                  {item.respuesta}
                                </span>
                              ) : (
                                <span className='text-gray-400'>Sin respuesta</span>
                              )}
                            </CustomTableCell>
                          </TableRow>
                        ))
                    )}
                  </TableBody>
                </Table>
              </div>
              {(historialModal?.items?.length ?? 0) > 0 && (
                <div className='flex justify-between items-center px-4 py-3 border-t border-gray-100'>
                  <TotalElementSelect
                    totalElement={historialModal?.items?.length ?? 0}
                    size={historialModal?.pageSize ?? 5}
                    setUrlParams={({ size }) =>
                      setHistorialModal((prev) => prev ? { ...prev, pageSize: size as number, page: 0 } : prev)
                    }
                  />
                  <PaginationTable
                    totalPages={Math.ceil((historialModal?.items?.length ?? 0) / (historialModal?.pageSize ?? 5))}
                    pageParams={(historialModal?.page ?? 0) + 1}
                    setUrlParams={({ page: p }) =>
                      setHistorialModal((prev) => prev ? { ...prev, page: (p as number) - 1 } : prev)
                    }
                  />
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
