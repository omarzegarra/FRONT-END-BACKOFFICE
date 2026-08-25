'use client';

import { useRef, useState } from 'react';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import {
  CircularProgress,
  Switch,
  Table,
  TableBody,
  TableRow,
  Tooltip,
} from '@mui/material';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import 'react-phone-number-input/style.css';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { useGestionClientes } from '../ModalGestionClientes/useGestionClientes';
import { ClientCreateRequest, ClientOrigen } from '../../interfaces/campaign.interface';
import { FilterBoxProspectos } from '../FilterBoxProspectos/FilterBoxProspectos';
import { getClients } from '../../services/client.service';
import { CircleCheckGreenIcon, CircleUnCheckIcon, PencilEditIcon } from '@global/icons';
import { useModal } from '@global/hooks/useModal';
import { ModalGestionFuncionarios } from '../ModalGestionFuncionarios/ModalGestionFuncionarios';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';

const ORIGENES: { value: ClientOrigen; label: string }[] = [
  { value: 'INSTAGRAM_CORIL',   label: 'Instagram Coril SAB' },
  { value: 'INSTAGRAM_BOLSAPP', label: 'Instagram Bolsapp'   },
  { value: 'TIKTOK',            label: 'TikTok'              },
  { value: 'OTROS',             label: 'Otros'               },
];

const EMPTY_FORM = (): { nombreCliente: string; telefono: string; dni: string; correo: string; origen: ClientOrigen | '' } => ({
  nombreCliente: '',
  telefono: '',
  dni: '',
  correo: '',
  origen: '',
});

interface PendingToggle {
  id: number;
  nombre: string;
  habilitado: boolean;
}

export const GestionClientesPage = () => {
  const funcionariosModal = useModal();
  const [showForm, setShowForm]           = useState(false);
  const [editingId, setEditingId]         = useState<number | null>(null);
  const [pendingToggle, setPendingToggle] = useState<PendingToggle | null>(null);
  const [form, setForm]               = useState(EMPTY_FORM());
  const [formErrors, setFormErrors]   = useState<Partial<Record<string, string>>>({});
  const [checkingPhone, setCheckingPhone] = useState(false);
  const lastCheckedPhone = useRef('');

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
    editClient,
    isEditing,
    toggleChatbot,
  } = useGestionClientes();

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const checkPhoneDuplicate = async (phone: string) => {
    if (!phone || !isValidPhoneNumber(phone)) return;
    if (phone === lastCheckedPhone.current) return;
    lastCheckedPhone.current = phone;
    setCheckingPhone(true);
    try {
      const res = await getClients(0, 5, { q: phone });
      const found = (res.data?.content ?? []).some(
        (c) => c.telefono === phone && c.id !== editingId,
      );
      if (found) {
        setFormErrors((prev) => ({
          ...prev,
          telefono: 'Este número de Teléfono ya está registrado',
        }));
      }
    } catch {
      /* silencioso */
    } finally {
      setCheckingPhone(false);
    }
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!form.nombreCliente.trim()) next.nombreCliente = 'Requerido';
    if (!form.telefono.trim()) {
      next.telefono = 'Requerido';
    } else if (!isValidPhoneNumber(form.telefono)) {
      next.telefono = 'Número inválido — selecciona el país y escribe el número';
    } else if (formErrors.telefono?.includes('ya está registrado')) {
      next.telefono = formErrors.telefono;
    }
    if (!form.origen) next.origen = 'Requerido';
    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit =() => {
    if (!validate()) return;
    if (editingId !== null) {
      editClient({
        id: editingId,
        body: {
          nombreCliente: form.nombreCliente?.trim() || undefined,
          telefono: form.telefono.trim(),
          dni: form.dni?.trim() || undefined,
          correo: form.correo?.trim() || undefined,
          origen: form.origen || undefined,
        },
      });
    } else {
      addClient({
        codigoCliente: '0',
        nombreCliente: form.nombreCliente?.trim() || undefined,
        telefono: form.telefono.trim(),
        dni: form.dni?.trim() || undefined,
        recibirChatbot: true,
        correo: form.correo?.trim() || undefined,
        origen: form.origen || undefined,
        contactado: false,
      } as ClientCreateRequest);
    }
    setForm(EMPTY_FORM());
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (client: (typeof clients)[0]) => {
    setForm({
      nombreCliente: client.nombreCliente ?? '',
      telefono: client.telefono ?? '',
      dni: client.dni ?? '',
      correo: client.correo ?? '',
      origen: (client.origen as ClientOrigen) ?? '',
    });
    setEditingId(client.id);
    lastCheckedPhone.current = client.telefono ?? '';
    setFormErrors({});
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setForm(EMPTY_FORM());
    setFormErrors({});
    setEditingId(null);
    lastCheckedPhone.current = '';
    setShowForm(false);
  };

  useEscapeKey(showForm, handleCancelForm);
  useEscapeKey(!!pendingToggle, () => setPendingToggle(null));

  const handleToggleConfirm = () => {
    if (!pendingToggle) return;
    toggleChatbot({ id: pendingToggle.id, habilitado: pendingToggle.habilitado, field: 'recibirChatbot' });
    setPendingToggle(null);
  };

  const isPending = isAdding || isEditing;

  const canSubmit =
    !isPending &&
    !checkingPhone &&
    form.nombreCliente.trim().length > 0 &&
    isValidPhoneNumber(form.telefono || '') &&
    !formErrors.telefono;

  return (
    <div className='space-y-4'>
      <ModalGestionFuncionarios
        open={funcionariosModal.open}
        onClose={funcionariosModal.closeModal}
      />

      <FilterBoxProspectos
        onNuevoProspecto={() => { setEditingId(null); setForm(EMPTY_FORM()); setShowForm(true); }}
        onGestionarFuncionarios={funcionariosModal.openModal}
      />

      <div className='bg-white rounded-xl w-full overflow-hidden'>
        {/* Formulario */}
        {showForm && (
          <div className='p-4 pb-0'>
          <div className='bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col gap-3'>
            <p className='text-sm font-semibold text-blue-700'>
              {editingId !== null ? 'Editar prospecto' : 'Registrar nuevo prospecto'}
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3'>

              {/* Nombre */}
              <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-gray-600'>Nombre <span className='text-red-500'>*</span></label>
                <input
                  value={form.nombreCliente}
                  onChange={(e) => handleChange('nombreCliente', e.target.value)}
                  placeholder='Nombre y apellido'
                  maxLength={200}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
                {formErrors.nombreCliente && (
                  <span className='text-xs text-red-500'>{formErrors.nombreCliente}</span>
                )}
              </div>

              {/* Teléfono */}
              <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-gray-600'>
                  Teléfono WhatsApp <span className='text-red-500'>*</span>
                </label>
                <div className='relative'>
                  <PhoneInput
                    defaultCountry='PE'
                    international
                    value={form.telefono}
                    onChange={(value) => {
                      handleChange('telefono', value ?? '');
                      lastCheckedPhone.current = '';
                    }}
                    onBlur={() => checkPhoneDuplicate(form.telefono)}
                    className='flex items-center border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus-within:border-blue-400 bg-white'
                    numberInputProps={{ className: 'flex-1 outline-none bg-transparent text-gray-900 ml-2' }}
                  />
                  {checkingPhone && (
                    <CircularProgress size={14} className='absolute right-3 top-1/2 -translate-y-1/2' />
                  )}
                </div>
                {formErrors.telefono && (
                  <span className='text-xs text-red-500'>{formErrors.telefono}</span>
                )}
              </div>

              {/* DNI */}
              <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-gray-600'>N° Documento</label>
                <input
                  value={form.dni}
                  onChange={(e) => handleChange('dni', e.target.value)}
                  placeholder='Ej. 12345678'
                  maxLength={20}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
              </div>

              {/* Correo */}
              <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-gray-600'>Correo (opcional)</label>
                <input
                  type='email'
                  value={form.correo}
                  onChange={(e) => handleChange('correo', e.target.value)}
                  placeholder='correo@ejemplo.com'
                  maxLength={200}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
              </div>

              {/* Origen */}
              <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-gray-600'>Origen <span className='text-red-500'>*</span></label>
                <select
                  value={form.origen}
                  onChange={(e) => handleChange('origen', e.target.value)}
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400 bg-white'>
                  <option value=''>Seleccionar...</option>
                  {ORIGENES.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                {formErrors.origen && (
                  <span className='text-xs text-red-500'>{formErrors.origen}</span>
                )}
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
                disabled={!canSubmit}
                className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'>
                {isPending && <CircularProgress size={14} sx={{ color: 'white' }} />}
                {editingId !== null ? 'Actualizar' : 'Guardar'}
              </button>
            </div>
          </div>
          </div>
        )}

        {/* Tabla */}
        <div className='overflow-x-auto'>
          {isFetching ? (
            <div className='flex justify-center items-center py-10'>
              <CircularProgress size={32} />
            </div>
          ) : (
            <Table size='small' className='border border-[#E7E8EB]'>
              <CustomTableHead>
                <TableRow>
                  {['Fecha de creación', 'Nombre', 'Teléfono', 'N° Documento', 'Correo', 'Origen', 'Funcionario', 'Contactado', 'Activo', 'Acciones'].map(
                    (col) => (
                      <CustomTableCell key={col} align='center'>
                        {col}
                      </CustomTableCell>
                    ),
                  )}
                </TableRow>
              </CustomTableHead>
              <TableBody>
                {clients.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={10} align='center'>
                      <span className='text-sm text-gray-400 py-4 block'>No hay prospectos registrados</span>
                    </CustomTableCell>
                  </TableRow>
                ) : (
                  clients.map((client) => (
                    <TableRow key={client.id} hover>
                      <CustomTableCell align='center'>
                        {client.creadoEn
                          ? new Date(client.creadoEn).toLocaleDateString('es-PE')
                          : '—'}
                      </CustomTableCell>
                      <CustomTableCell align='center'>{client.nombreCliente || '—'}</CustomTableCell>
                      <CustomTableCell align='center'>{client.telefono}</CustomTableCell>
                      <CustomTableCell align='center'>{client.dni || '—'}</CustomTableCell>
                      <CustomTableCell align='center'>{client.correo || '—'}</CustomTableCell>
                      <CustomTableCell align='center'>
                        {client.origen
                          ? ORIGENES.find((o) => o.value === client.origen)?.label ?? client.origen
                          : '—'}
                      </CustomTableCell>
                      <CustomTableCell align='center'>{client.funcionario ?? '—'}</CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title={client.contactado ? 'Contactado' : 'No contactado'}>
                          <span>
                            {client.contactado
                              ? <CircleCheckGreenIcon sx={{ fontSize: 22 }} />
                              : <CircleUnCheckIcon sx={{ fontSize: 22, color: '#d1d5db' }} />
                            }
                          </span>
                        </Tooltip>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title={client.recibirChatbot ? 'Desactivar' : 'Activar'}>
                          <Switch
                            size='small'
                            checked={client.recibirChatbot}
                            onChange={(_, checked) =>
                              setPendingToggle({ id: client.id, nombre: client.nombreCliente ?? client.telefono, habilitado: checked })
                            }
                            color='primary'
                          />
                        </Tooltip>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title='Editar prospecto'>
                          <button
                            onClick={() => handleEdit(client)}
                            className='p-1.5 rounded-lg hover:bg-blue-50'>
                            <PencilEditIcon sx={{ color: '#1164E7', fontSize: 20 }} />
                          </button>
                        </Tooltip>
                      </CustomTableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </div>

        <div className='flex justify-between items-center px-4 pb-4 pt-2'>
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

      <CustomModalConfirmation
        open={!!pendingToggle}
        onClose={() => setPendingToggle(null)}
        onConfirm={handleToggleConfirm}
        title={pendingToggle?.habilitado ? 'Activar prospecto' : 'Desactivar prospecto'}
        content={`¿Deseas ${pendingToggle?.habilitado ? 'activar' : 'desactivar'} a ${pendingToggle?.nombre} para recibir campañas?`}
        question='Esta acción puede revertirse en cualquier momento.'
        labelPrimary={pendingToggle?.habilitado ? 'Activar' : 'Desactivar'}
        labelSecundary='Cancelar'
      />
    </div>
  );
};
