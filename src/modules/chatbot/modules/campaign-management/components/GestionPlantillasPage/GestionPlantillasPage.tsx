'use client';

import { useState } from 'react';
import { CircularProgress, Table, TableBody, TableRow, Tooltip } from '@mui/material';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { TrashIcon, EyeIcon } from '@global/icons';
import { useWhatsAppTemplates } from '../../../whatsapp-templates/components/useWhatsAppTemplates';
import { ModalCreateTemplate } from '../../../whatsapp-templates/components/ModalCreateTemplate/ModalCreateTemplate';
import { ModalTemplateStatus } from '../../../whatsapp-templates/components/ModalTemplateStatus/ModalTemplateStatus';
import { TemplateResponse, TemplateStatus } from '../../../whatsapp-templates/interfaces/template.interface';
import { FilterBoxPlantillas } from '../FilterBoxPlantillas/FilterBoxPlantillas';
import { useTemplatesFilterStore } from '../../store/useTemplatesFilterStore';
import { checkTemplateInUse } from '../../services/campaign-management.service';

const STATUS_CONFIG: Record<TemplateStatus, { label: string; color: string }> = {
  PENDING:  { label: 'Pendiente',  color: 'bg-yellow-100 text-yellow-800' },
  APPROVED: { label: 'Aprobada',   color: 'bg-green-100 text-green-800' },
  REJECTED: { label: 'Rechazada',  color: 'bg-red-100 text-red-800' },
  PAUSED:   { label: 'Pausada',    color: 'bg-gray-100 text-gray-700' },
};

const StatusBadge = ({ status }: { status: string }) => {
  const cfg = STATUS_CONFIG[status as TemplateStatus] ?? { label: status, color: 'bg-gray-100 text-gray-700' };
  return (
    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
};

const TestRow = ({
  tpl,
  onSendTest,
  isSendingTest,
}: {
  tpl: TemplateResponse;
  onSendTest: (nombre: string, telefono: string, bodyVars: string[]) => void;
  isSendingTest: boolean;
}) => {
  const detectedCount = (tpl.cuerpo?.match(/\{\{[^}]+\}\}/g) ?? []).length;
  const [showInput, setShowInput] = useState(false);
  const [phone, setPhone] = useState('');
  const [varValues, setVarValues] = useState<string[]>([]);

  const handleOpen = () => {
    setVarValues(Array.from({ length: detectedCount }, (_, i) => `Prueba${i + 1}`));
    setShowInput(true);
  };

  const handleClose = () => {
    setShowInput(false);
    setPhone('');
    setVarValues([]);
  };

  const handleSend = () => {
    if (!phone.trim()) return;
    onSendTest(tpl.nombre, phone.trim(), varValues);
    handleClose();
  };

  const updateVar = (i: number, val: string) =>
    setVarValues(prev => prev.map((v, idx) => idx === i ? val : v));

  if (showInput) {
    return (
      <div className='flex flex-col gap-2 items-center py-1 min-w-[220px]'>
        <PhoneInput
          defaultCountry='PE'
          international
          value={phone}
          onChange={(value) => setPhone(value ?? '')}
          className='flex items-center border border-gray-300 rounded-lg px-2 py-1.5 text-sm text-gray-800 focus-within:border-green-400 w-full'
          numberInputProps={{ className: 'flex-1 outline-none bg-transparent text-gray-900 ml-1 w-24' }}
        />
        {varValues.map((v, i) => (
          <div key={i} className='flex items-center gap-1 w-full'>
            <span className='text-xs font-mono text-gray-400 shrink-0'>{`{{${i + 1}}}`}</span>
            <input
              value={v}
              onChange={e => updateVar(i, e.target.value)}
              className='flex-1 border border-gray-300 rounded px-2 py-1 text-xs text-gray-800 focus:outline-none focus:border-green-400'
              placeholder={`Variable ${i + 1}`}
            />
          </div>
        ))}
        <div className='flex items-center gap-2 w-full'>
          <button
            onClick={handleSend}
            disabled={isSendingTest || !phone.trim()}
            className='flex-1 px-2 py-1.5 rounded-lg bg-green-500 text-white text-xs font-medium hover:bg-green-600 disabled:opacity-50 flex items-center justify-center gap-1'>
            {isSendingTest ? <CircularProgress size={10} sx={{ color: 'white' }} /> : null}
            Enviar
          </button>
          <button
            onClick={handleClose}
            className='text-gray-400 hover:text-gray-600 font-bold text-sm leading-none'>
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <Tooltip title='Enviar prueba'>
      <button
        onClick={handleOpen}
        className='p-1.5 rounded-lg hover:bg-green-50 transition-colors'>
        <svg className='w-5 h-5 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.8}
            d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8' />
        </svg>
      </button>
    </Tooltip>
  );
};

export const GestionPlantillasPage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateResponse | null>(null);
  const [pendingDelete, setPendingDelete] = useState<TemplateResponse | null>(null);
  const [usageBlocked, setUsageBlocked] = useState(false);
  const [checkingDeleteId, setCheckingDeleteId] = useState<string | null>(null);

  const handleOpenDelete = async (tpl: TemplateResponse) => {
    setCheckingDeleteId(tpl.nombre);
    try {
      const res = await checkTemplateInUse(tpl.nombre);
      setUsageBlocked(res.data === true);
    } catch {
      setUsageBlocked(false);
    } finally {
      setCheckingDeleteId(null);
      setPendingDelete(tpl);
    }
  };

  const { filters } = useTemplatesFilterStore();

  const {
    templates,
    isFetching,
    camposCliente,
    createOpen,
    setCreateOpen,
    create,
    isCreating,
    remove,
    isDeleting,
    sendTest,
    isSendingTest,
  } = useWhatsAppTemplates();

  const handleOpenStatus = (tpl: TemplateResponse) => {
    setSelectedTemplate(tpl);
    setStatusOpen(true);
  };

  const filtered = templates.filter((tpl) => {
    if (filters.search && !tpl.nombre.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.estado && tpl.estado !== filters.estado) return false;
    if (filters.categoria && tpl.categoria !== filters.categoria) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginatedTemplates = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handlePageSize = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <div className='space-y-4'>
      <FilterBoxPlantillas onNuevaPlantilla={() => setCreateOpen(true)} />

      <div className='bg-white rounded-xl w-full overflow-hidden'>
        {/* Tabla */}
        <div className='overflow-x-auto'>
          {isFetching ? (
            <div className='flex justify-center items-center py-10'>
              <CircularProgress size={36} />
            </div>
          ) : (
            <Table size='small' className='border border-[#E7E8EB]'>
              <CustomTableHead>
                <TableRow>
                  {['Nombre', 'Categoría', 'Idioma', 'Estado', 'Acciones'].map((col) => (
                    <CustomTableCell key={col} align='center'>
                      <span className='text-sm font-semibold'>{col}</span>
                    </CustomTableCell>
                  ))}
                </TableRow>
              </CustomTableHead>
              <TableBody>
                {paginatedTemplates.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={5} align='center'>
                      <span className='text-base text-gray-500 py-6 block'>No hay plantillas registradas</span>
                    </CustomTableCell>
                  </TableRow>
                ) : (
                  paginatedTemplates.map((tpl: TemplateResponse) => (
                    <TableRow key={tpl.id ?? tpl.nombre} hover>
                      <CustomTableCell align='center'>
                        <span className='font-mono text-sm text-gray-800'>{tpl.nombre}</span>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <span className='text-sm text-gray-800'>{tpl.categoria}</span>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <span className='text-sm text-gray-800'>{tpl.idioma?.toUpperCase()}</span>
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <StatusBadge status={tpl.estado} />
                      </CustomTableCell>
                      <CustomTableCell align='center'>
                        <div className='flex items-center justify-center gap-1'>
                          {/* Ver detalle */}
                          <Tooltip title='Ver detalle'>
                            <button
                              onClick={() => handleOpenStatus(tpl)}
                              className='p-1.5 rounded-lg hover:bg-blue-50 transition-colors'>
                              <EyeIcon sx={{ color: '#1164E7', fontSize: 22 }} />
                            </button>
                          </Tooltip>

                          {/* Enviar prueba — solo plantillas aprobadas */}
                          {tpl.estado === 'APPROVED' && (
                            <TestRow
                              tpl={tpl}
                              onSendTest={(nombre, telefono, bodyVars) => {
                                sendTest({ nombre, telefono, bodyVars });
                              }}
                              isSendingTest={isSendingTest}
                            />
                          )}

                          {/* Eliminar */}
                          <Tooltip title='Eliminar plantilla'>
                            <button
                              onClick={() => handleOpenDelete(tpl)}
                              disabled={isDeleting || checkingDeleteId === tpl.nombre}
                              className='p-1.5 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-40'>
                              <TrashIcon sx={{ color: '#dc2626', fontSize: 22 }} />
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

        {filtered.length > 0 && (
          <div className='flex justify-between items-center px-4 py-3 border-t border-gray-100'>
            <TotalElementSelect
              totalElement={filtered.length}
              setUrlParams={({ size }) => handlePageSize(size as number)}
              size={pageSize}
            />
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={({ page: p }) => setPage(p as number)}
              pageParams={page}
            />
          </div>
        )}
      </div>

      <CustomModalConfirmation
        open={!!pendingDelete}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => { if (pendingDelete) { remove(pendingDelete.nombre); setPendingDelete(null); } }}
        title='¿Eliminar plantilla?'
        content={`Estás a punto de eliminar "${pendingDelete?.nombre}". Esta acción no se puede deshacer.`}
        question={
          usageBlocked
            ? 'Esta plantilla está asignada a una campaña activa y no puede eliminarse.'
            : '¿Confirmas que deseas eliminarla?'
        }
        labelPrimary='Eliminar'
        labelSecundary='Cancelar'
        isPending={isDeleting || usageBlocked}
      />

      <ModalCreateTemplate
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onConfirm={create}
        isPending={isCreating}
        camposCliente={camposCliente}
      />

      <ModalTemplateStatus
        open={statusOpen}
        onClose={() => setStatusOpen(false)}
        template={selectedTemplate}
      />
    </div>
  );
};
