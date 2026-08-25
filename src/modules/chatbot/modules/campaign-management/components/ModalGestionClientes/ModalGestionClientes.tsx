'use client';

import { useState } from 'react';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import {
  CircularProgress,
  Switch,
  Table,
  TableBody,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { useGestionClientes } from './useGestionClientes';
import { useProspectosFilterStore } from '../../store/useProspectosFilterStore';
import { ClientCreateRequest, ClientOrigen } from '../../interfaces/campaign.interface';

interface Props {
  open: boolean;
  onClose: () => void;
}

const EMPTY_FORM: ClientCreateRequest = {
  codigoCliente: '0',
  nombreCliente: '',
  telefono: '',
  recibirChatbot: true,
  origen: undefined,
  correo: '',
  funcionario: undefined,
  contactado: false,
};

export const ModalGestionClientes = ({ open, onClose }: Props) => {
	useEscapeKey(open, onClose);
  const [showForm, setShowForm] = useState(false);

  const { filters, setFilters, resetFilters } = useProspectosFilterStore();
  const recibirChatbot = filters.recibirChatbot;
  const handleRecibirChatbotChange = (v: '' | 'true' | 'false') =>
    setFilters({ ...filters, recibirChatbot: v });

  const {
    clients,
    isFetching,
    totalPages,
    page,
    totalElements,
    setPage,
    pageSize,
    setPageSize,
    addClient,
    isAdding,
    removeClient,
    toggleChatbot,
  } = useGestionClientes();

  const [form, setForm] = useState<ClientCreateRequest>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ClientCreateRequest, string>>>({});

  const handleChange = (field: keyof ClientCreateRequest, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const next: typeof errors = {};
    if (!form.telefono.trim()) next.telefono = 'Requerido';
    else if (!isValidPhoneNumber(form.telefono))
      next.telefono = 'Número inválido — selecciona el país y escribe el número';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    addClient({
      codigoCliente: form.codigoCliente.trim() || '0',
      nombreCliente: form.nombreCliente?.trim() || undefined,
      telefono: form.telefono.trim(),
      recibirChatbot: true,
      origen: form.origen || undefined,
      correo: form.correo?.trim() || undefined,
      funcionario: form.funcionario || undefined,
      contactado: form.contactado ?? false,
    });
  };

  const handleCancelForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setShowForm(false);
  };

  return (
    <CustomModal open={open} onClose={onClose} width='90%'>
      <div className='h-[80vh] flex flex-col gap-4 mt-2 w-full'>
        <div className='flex items-center justify-between'>
          <div>
            <h3 className='font-medium text-2xl text-blue-400'>Gestionar clientes</h3>
            <p className='text-sm text-gray-500 mt-1'>
              {totalElements} cliente(s) registrado(s) — las campañas se envían a todos los activos
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors'>
              + Nuevo cliente
            </button>
          )}
        </div>

        {/* Filtros */}
        <div className='flex flex-wrap items-end gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3'>
          <div className='flex flex-col gap-1 flex-1 min-w-[160px]'>
            <label className='text-xs text-gray-500'>Nombre</label>
            <input
              value={filters.nombre}
              onChange={(e) => setFilters({ ...filters, nombre: e.target.value })}
              placeholder='Ej: Juan Pérez'
              className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
            />
          </div>
          <div className='flex flex-col gap-1 flex-1 min-w-[160px]'>
            <label className='text-xs text-gray-500'>Teléfono</label>
            <input
              value={filters.telefono}
              onChange={(e) => setFilters({ ...filters, telefono: e.target.value })}
              placeholder='Ej: 987654321'
              className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
            />
          </div>
          <div className='flex flex-col gap-1'>
            <label className='text-xs text-gray-500'>Estado</label>
            <select
              value={recibirChatbot}
              onChange={(e) =>
                handleRecibirChatbotChange(e.target.value as '' | 'true' | 'false')
              }
              className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 bg-white'>
              <option value=''>Todos</option>
              <option value='true'>Activos</option>
              <option value='false'>Inactivos</option>
            </select>
          </div>
          {(filters.nombre || filters.telefono || recibirChatbot) && (
            <button
              onClick={resetFilters}
              className='px-3 py-2 rounded-lg border border-gray-300 text-sm text-gray-500 hover:bg-gray-100'>
              Limpiar
            </button>
          )}
        </div>

        {showForm && (
          <div className='bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col gap-3'>
            <p className='text-sm font-medium text-blue-700'>Registrar nuevo cliente</p>
            <div className='grid grid-cols-3 gap-3'>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>
                  Código <span className='text-red-500'>*</span>
                </label>
                <input
                  value={form.codigoCliente}
                  onChange={(e) => handleChange('codigoCliente', e.target.value)}
                  placeholder='Ej: 10012345'
                  maxLength={20}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
                {errors.codigoCliente && (
                  <span className='text-xs text-red-500'>{errors.codigoCliente}</span>
                )}
              </div>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>Nombre</label>
                <input
                  value={form.nombreCliente}
                  onChange={(e) => handleChange('nombreCliente', e.target.value)}
                  placeholder='Nombre completo'
                  maxLength={200}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
              </div>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>
                  Teléfono WhatsApp <span className='text-red-500'>*</span>
                </label>
                <PhoneInput
                  defaultCountry='PE'
                  international
                  value={form.telefono}
                  onChange={(value) => handleChange('telefono', value ?? '')}
                  className='flex items-center border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus-within:border-blue-400'
                  numberInputProps={{ className: 'flex-1 outline-none bg-transparent text-gray-900 ml-2' }}
                />
                {errors.telefono && (
                  <span className='text-xs text-red-500'>{errors.telefono}</span>
                )}
              </div>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>Origen</label>
                <select
                  value={form.origen ?? ''}
                  onChange={(e) => setForm((p) => ({ ...p, origen: (e.target.value as ClientOrigen) || undefined }))}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 bg-white'>
                  <option value=''>Sin especificar</option>
                  <option value='INSTAGRAM_CORIL'>Instagram Coril SAB</option>
                  <option value='INSTAGRAM_BOLSAPP'>Instagram Bolsapp</option>
                  <option value='TIKTOK'>TikTok</option>
                  <option value='OTROS'>Otros</option>
                </select>
              </div>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>Correo</label>
                <input
                  type='email'
                  value={form.correo ?? ''}
                  onChange={(e) => handleChange('correo', e.target.value)}
                  placeholder='correo@ejemplo.com'
                  maxLength={200}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
              </div>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-600'>Código funcionario</label>
                <input
                  type='number'
                  value={form.funcionario ?? ''}
                  onChange={(e) => setForm((p) => ({ ...p, funcionario: e.target.value ? Number(e.target.value) : undefined }))}
                  placeholder='Ej: 1042'
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
              </div>
            </div>
            <div className='flex gap-2 justify-end'>
              <button
                onClick={handleCancelForm}
                className='px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-50'>
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                disabled={isAdding}
                className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50'>
                Guardar
              </button>
            </div>
          </div>
        )}

        <div className='flex-1 min-h-0 overflow-y-auto'>
          {isFetching ? (
            <div className='flex justify-center items-center h-full py-10'>
              <CircularProgress size={32} />
            </div>
          ) : (
            <Table size='small'>
              <TableHead>
                <TableRow>
                  {['Código', 'Nombre', 'Teléfono', 'Origen', 'Correo', 'Funcionario', 'Contactado', 'Activo', 'Acciones'].map((col) => (
                    <CustomTableCell key={col} align='center'>
                      {col}
                    </CustomTableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {clients.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={9} align='center'>
                      <span className='text-sm text-gray-400 py-4 block'>
                        No hay clientes registrados
                      </span>
                    </CustomTableCell>
                  </TableRow>
                ) : (
                  clients.map((client) => (
                    <TableRow key={client.id} hover>
                      <CustomTableCell align='center'>{client.codigoCliente}</CustomTableCell>
                      <CustomTableCell align='center'>{client.nombreCliente || '—'}</CustomTableCell>
                      <CustomTableCell align='center'>{client.telefono}</CustomTableCell>
                      <CustomTableCell align='center'>
                        {client.origen
                          ? ({ INSTAGRAM_CORIL: 'Instagram Coril SAB', INSTAGRAM_BOLSAPP: 'Instagram Bolsapp', TIKTOK: 'TikTok', OTROS: 'Otros' } as Record<string, string>)[client.origen] ?? client.origen
                          : '—'}
                      </CustomTableCell>
                      <CustomTableCell align='center'>{client.correo || '—'}</CustomTableCell>
                      <CustomTableCell align='center'>{client.funcionario ?? '—'}</CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title={client.contactado ? 'Marcar como no contactado' : 'Marcar como contactado'}>
                          <Switch
                            size='small'
                            checked={client.contactado ?? false}
                            onChange={(_, checked) =>
                              toggleChatbot({ id: client.id, habilitado: checked, field: 'contactado' })
                            }
                            color='success'
                          />
                        </Tooltip>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title={client.recibirChatbot ? 'Desactivar envío' : 'Activar envío'}>
                          <Switch
                            size='small'
                            checked={client.recibirChatbot}
                            onChange={(_, checked) =>
                              toggleChatbot({ id: client.id, habilitado: checked, field: 'recibirChatbot' })
                            }
                            color='primary'
                          />
                        </Tooltip>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <button
                          onClick={() => removeClient(client.id)}
                          className='text-red-500 text-xs underline hover:text-red-700'>
                          Eliminar
                        </button>
                      </CustomTableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </div>

        <div className='flex justify-between items-center mt-2'>
          <TotalElementSelect
            totalElement={totalElements}
            setUrlParams={({ size: s }) => setPageSize(s)}
            size={pageSize}
          />
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={({ page: p }) => setPage((p as number) - 1)}
            pageParams={page + 1}
          />
        </div>
      </div>
    </CustomModal>
  );
};
