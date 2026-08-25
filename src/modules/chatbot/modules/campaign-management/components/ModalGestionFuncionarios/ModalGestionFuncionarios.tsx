'use client';

import { useState } from 'react';
import { Autocomplete, CircularProgress, Switch, Table, TableBody, TableHead, TableRow, TextField, Typography, Tooltip } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { CampaignModal } from '../CampaignModal/CampaignModal';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { PencilEditIcon, TrashIcon } from '@global/icons';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { useLoaderStore } from '@global/store/loader/useLoader';
import {
  EmpleadoCatalogoResponse,
  FuncionarioCreateRequest,
  FuncionarioResponse,
  FuncionarioUpdateRequest,
} from '../../interfaces/campaign.interface';
import {
  createFuncionario,
  deleteFuncionario,
  getCatalogoEmpleados,
  getFuncionarios,
  updateFuncionario,
} from '../../services/funcionario.service';

interface Props {
  open: boolean;
  onClose: () => void;
}

type FormMode = 'create' | 'edit';

const EMPTY_FORM = (): FuncionarioCreateRequest => ({
  codigoFuncionario: 0,
  numeroTelefono: '',
  correoFuncionario: '',
  estadoFuncionario: '0',
  estadoAsignacion: '1',
  estac01: '0',
});

export const ModalGestionFuncionarios = ({ open, onClose }: Props) => {
  const [pendingToggle, setPendingToggle] = useState<{ id: number; correo: string; activar: boolean } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<FuncionarioResponse | null>(null);

  const { setLoader } = useLoaderStore();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>('create');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FuncionarioCreateRequest>(EMPTY_FORM());
  const [formErrors, setFormErrors] = useState<Partial<Record<string, string>>>({});
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: catalogoData } = useQuery({
    queryKey: ['empleados-catalogo'],
    queryFn: async () => {
      const res = await getCatalogoEmpleados();
      return res.data ?? [];
    },
    staleTime: 5 * 60_000,
  });

  const catalogo: EmpleadoCatalogoResponse[] = catalogoData ?? [];

  const { data, isLoading } = useQuery({
    queryKey: ['funcionarios-all'],
    queryFn: async () => {
      const res = await getFuncionarios(0, 1000);
      return res.data?.content ?? [];
    },
    enabled: open,
    staleTime: 30_000,
  });

  const allFuncionarios: FuncionarioResponse[] = data ?? [];
  const totalElements = allFuncionarios.length;
  const totalPages = Math.ceil(totalElements / pageSize);
  const pagedFuncionarios = allFuncionarios.slice(page * pageSize, (page + 1) * pageSize);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['funcionarios-all'] });

  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: (body: FuncionarioCreateRequest) => createFuncionario(body),
    onSuccess: () => {
      toast.success('Funcionario registrado');
      invalidate();
      handleCancelForm();
    },
    onError: () => toast.error('Error al registrar funcionario'),
  });

  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, body }: { id: number; body: FuncionarioUpdateRequest }) =>
      updateFuncionario(id, body),
    onSuccess: () => {
      toast.success('Funcionario actualizado');
      invalidate();
      handleCancelForm();
    },
    onError: () => toast.error('Error al actualizar funcionario'),
  });

  const { mutate: remove, isPending: isDeleting } = useMutation({
    mutationFn: (id: number) => deleteFuncionario(id),
    onMutate: () => setLoader(true),
    onSuccess: () => {
      toast.success('Funcionario eliminado');
      invalidate();
      setPendingDelete(null);
    },
    onError: () => toast.error('Error al eliminar funcionario'),
    onSettled: () => setLoader(false),
  });

  const { mutate: toggleEstado } = useMutation({
    mutationFn: ({ id, body }: { id: number; body: FuncionarioUpdateRequest }) =>
      updateFuncionario(id, body),
    onMutate: () => setLoader(true),
    onSuccess: () => {
      toast.success('Estado actualizado');
      invalidate();
    },
    onError: () => toast.error('Error al actualizar estado'),
    onSettled: () => setLoader(false),
  });

  const handleChange = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.codigoFuncionario || form.codigoFuncionario <= 0)
      errors.codigoFuncionario = 'Requerido';
    if (!form.numeroTelefono.trim()) errors.numeroTelefono = 'Requerido';
    if (!form.correoFuncionario.trim()) errors.correoFuncionario = 'Requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correoFuncionario))
      errors.correoFuncionario = 'Correo inválido';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (formMode === 'create') {
      create(form);
    } else if (editingId !== null) {
      update({ id: editingId, body: form });
    }
  };

  const handleEdit = (f: FuncionarioResponse) => {
    setForm({
      codigoFuncionario: f.codigoFuncionario,
      numeroTelefono: f.numeroTelefono,
      correoFuncionario: f.correoFuncionario,
      estadoFuncionario: f.estadoFuncionario,
      estadoAsignacion: f.estadoAsignacion,
      estac01: f.estac01,
    });
    setEditingId(f.id);
    setFormMode('edit');
    setFormErrors({});
    setShowForm(true);
  };

  const handleToggleEstado = (f: FuncionarioResponse) => {
    setPendingToggle({ id: f.id, correo: f.correoFuncionario, activar: f.estadoFuncionario !== '0' });
  };

  const handleConfirmToggle = () => {
    if (!pendingToggle) return;
    const nuevoEstado = pendingToggle.activar ? '0' : '1';
    toggleEstado({ id: pendingToggle.id, body: { estadoFuncionario: nuevoEstado } });
    setPendingToggle(null);
  };

  const handleCancelForm = () => {
    setForm(EMPTY_FORM());
    setFormErrors({});
    setEditingId(null);
    setFormMode('create');
    setShowForm(false);
  };

  useEscapeKey(!!pendingDelete, () => setPendingDelete(null));
  useEscapeKey(!!pendingToggle && !pendingDelete, () => setPendingToggle(null));
  useEscapeKey(showForm && !pendingToggle && !pendingDelete, handleCancelForm);
  useEscapeKey(open && !showForm && !pendingToggle && !pendingDelete, onClose);

  const isPending = isCreating || isUpdating;

  return (
    <>
    <CampaignModal open={open} onClose={onClose} width='85%' disableBackdropClick={!!pendingDelete || !!pendingToggle}>
      <div className='flex flex-col gap-4 mt-2'>
        {/* Encabezado */}
        <div className='flex items-center justify-between'>
          <div>
            <h3 className='font-medium text-2xl text-blue-400'>Gestión de Funcionarios</h3>
            <p className='text-sm text-gray-500 mt-0.5'>{totalElements} funcionario(s) registrado(s)</p>
          </div>
          {!showForm && (
            <button
              onClick={() => { setFormMode('create'); setShowForm(true); }}
              className='mr-8 px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 flex items-center gap-2'>
              + Nuevo funcionario
            </button>
          )}
        </div>

        {/* Formulario inline */}
        {showForm && (
          <div className='bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col gap-3'>
            <p className='text-sm font-semibold text-blue-700'>
              {formMode === 'create' ? 'Registrar nuevo funcionario' : 'Editar funcionario'}
            </p>
            <div className='flex flex-wrap gap-3 justify-end'>
              {/* Empleado */}
              <div className='flex flex-col' style={{ position: 'relative', flex: '2 1 280px' }}>
                <Typography component='label' variant='primaryLabel'>
                  Nombre del funcionario <span style={{ color: '#ef4444' }}>*</span>
                </Typography>
                <Autocomplete
                  options={catalogo.map((e) => ({ value: String(e.codigo), label: `${e.codigo} - ${e.nombre}`, data: e }))}
                  getOptionLabel={(opt) => opt.label}
                  value={
                    catalogo
                      .map((e) => ({ value: String(e.codigo), label: `${e.codigo} - ${e.nombre}`, data: e }))
                      .find((o) => o.value === String(form.codigoFuncionario)) ?? null
                  }
                  isOptionEqualToValue={(opt, val) => opt.value === val.value}
                  onChange={(_, selected) =>
                    handleChange('codigoFuncionario', selected?.data?.codigo ?? 0)
                  }
                  noOptionsText='Sin resultados'
                  sx={{ width: '100%', height: '50px' }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder='Seleccione el funcionario'
                      sx={{
                        '&.MuiFormControl-root': { height: '100%' },
                        '& .MuiInputBase-root': {
                          height: '100%',
                          paddingTop: '18px',
                          paddingBottom: '4px',
                          paddingLeft: '15px',
                          border: '1px solid',
                          borderColor: formErrors.codigoFuncionario ? '#ef4444' : 'blue.400',
                          borderRadius: '10px',
                          fontSize: '14px',
                          fontWeight: '400',
                          boxShadow: 'none',
                          '&.Mui-focused': { borderColor: 'blue.400', boxShadow: 'none' },
                          '&:hover': { borderColor: 'blue.400' },
                        },
                        '& .MuiInputBase-input': { padding: '0 !important' },
                        '& .MuiOutlinedInput-notchedOutline': { display: 'none' },
                      }}
                    />
                  )}
                  slotProps={{
                    listbox: {
                      sx: {
                        height: '180px',
                        color: 'blue.400',
                        fontWeight: '400',
                        fontSize: '14px',
                        paddingY: '0px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: 'blue.200',
                        '& .MuiAutocomplete-option': { paddingY: '12px' },
                      },
                    },
                  }}
                />
                {formErrors.codigoFuncionario && (
                  <span className='text-xs text-red-500 mt-0.5'>{formErrors.codigoFuncionario}</span>
                )}
              </div>

              {/* Teléfono */}
              <div className='flex flex-col gap-1' style={{ flex: '1 1 160px' }}>
                <label className='text-xs font-medium text-gray-600'>
                  Teléfono <span className='text-red-500'>*</span>
                </label>
                <input
                  value={form.numeroTelefono}
                  onChange={(e) => handleChange('numeroTelefono', e.target.value)}
                  placeholder='+51 999 999 999'
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
                {formErrors.numeroTelefono && (
                  <span className='text-xs text-red-500'>{formErrors.numeroTelefono}</span>
                )}
              </div>

              {/* Correo */}
              <div className='flex flex-col gap-1' style={{ flex: '1 1 180px' }}>
                <label className='text-xs font-medium text-gray-600'>
                  Correo <span className='text-red-500'>*</span>
                </label>
                <input
                  type='email'
                  value={form.correoFuncionario}
                  onChange={(e) => handleChange('correoFuncionario', e.target.value)}
                  placeholder='funcionario@banco.com'
                  className='border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
                />
                {formErrors.correoFuncionario && (
                  <span className='text-xs text-red-500'>{formErrors.correoFuncionario}</span>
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
                disabled={isPending}
                className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 flex items-center gap-2'>
                {isPending && <CircularProgress size={14} sx={{ color: 'white' }} />}
                {formMode === 'create' ? 'Guardar' : 'Actualizar'}
              </button>
            </div>
          </div>
        )}

        {/* Tabla */}
        <div className='overflow-x-auto'>
          {isLoading ? (
            <div className='flex justify-center py-8'>
              <CircularProgress size={32} />
            </div>
          ) : (
            <Table size='small'>
              <TableHead>
                <TableRow>
                  {['Código', 'Teléfono', 'Correo', 'Estado', 'Acciones'].map((col) => (
                    <CustomTableCell key={col} align='center'>{col}</CustomTableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {pagedFuncionarios.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={5} align='center'>
                      <span className='text-sm text-gray-400 py-4 block'>
                        No hay funcionarios registrados
                      </span>
                    </CustomTableCell>
                  </TableRow>
                ) : (
                  pagedFuncionarios.map((f) => (
                    <TableRow key={f.id} hover>
                      <CustomTableCell align='center'>{f.codigoFuncionario}</CustomTableCell>
                      <CustomTableCell align='center'>{f.numeroTelefono}</CustomTableCell>
                      <CustomTableCell align='center'>{f.correoFuncionario}</CustomTableCell>
                      <CustomTableCell align='center'>
                        <Tooltip title={f.estadoFuncionario === '0' ? 'Activo' : 'Inactivo'}>
                          <Switch
                            size='small'
                            checked={f.estadoFuncionario === '0'}
                            onChange={() => handleToggleEstado(f)}
                            color='success'
                          />
                        </Tooltip>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <div className='flex items-center justify-center gap-2'>
                          <Tooltip title='Editar'>
                            <button
                              onClick={() => handleEdit(f)}
                              className='p-1.5 rounded-lg hover:bg-blue-50'>
                              <PencilEditIcon sx={{ fontSize: 18, color: '#1164E7' }} />
                            </button>
                          </Tooltip>
                          <Tooltip title='Eliminar'>
                            <button
                              onClick={() => setPendingDelete(f)}
                              className='p-1.5 rounded-lg hover:bg-red-50'>
                              <TrashIcon sx={{ fontSize: 18, color: '#dc2626' }} />
                            </button>
                          </Tooltip>
                        </div>
                      </CustomTableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Paginación */}
        {!isLoading && totalElements > 0 && (
          <div className='flex justify-between items-center mt-1'>
            <TotalElementSelect
              totalElement={totalElements}
              setUrlParams={({ size: s }) => { setPageSize(s as number); setPage(0); }}
              size={pageSize}
            />
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={({ page: p }) => setPage((p as number) - 1)}
              pageParams={page + 1}
            />
          </div>
        )}
      </div>
    </CampaignModal>

    <CustomModalConfirmation
      open={!!pendingToggle}
      onClose={() => setPendingToggle(null)}
      onConfirm={handleConfirmToggle}
      title={pendingToggle?.activar ? 'Activar funcionario' : 'Desactivar funcionario'}
      content={`¿Deseas ${pendingToggle?.activar ? 'activar' : 'desactivar'} al funcionario ${pendingToggle?.correo}?`}
      question='Esta acción puede revertirse en cualquier momento.'
      labelPrimary={pendingToggle?.activar ? 'Activar' : 'Desactivar'}
      labelSecundary='Cancelar'
    />

    <CustomModalConfirmation
      open={!!pendingDelete}
      onClose={() => setPendingDelete(null)}
      onConfirm={() => { if (pendingDelete) remove(pendingDelete.id); }}
      title='¿Eliminar funcionario?'
      content={`Estás a punto de eliminar al funcionario ${pendingDelete?.correoFuncionario}.`}
      question='Esta acción no se puede deshacer.'
      labelPrimary='Eliminar'
      labelSecundary='Cancelar'
      isPending={isDeleting}
    />
    </>
  );
};
