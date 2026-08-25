'use client';

import { useState } from 'react';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { CircularProgress, Table, TableBody, TableHead, TableRow } from '@mui/material';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { useWhatsAppTemplates } from '../../../whatsapp-templates/components/useWhatsAppTemplates';
import { ModalCreateTemplate } from '../../../whatsapp-templates/components/ModalCreateTemplate/ModalCreateTemplate';
import { ModalTemplateStatus } from '../../../whatsapp-templates/components/ModalTemplateStatus/ModalTemplateStatus';
import { TemplateResponse, TemplateStatus } from '../../../whatsapp-templates/interfaces/template.interface';

interface Props {
  open: boolean;
  onClose: () => void;
}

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
  onSendTest: (nombre: string, telefono: string) => void;
  isSendingTest: boolean;
}) => {
  const [showInput, setShowInput] = useState(false);
  const [phone, setPhone] = useState('');

  const handleSend = () => {
    if (!phone.trim()) return;
    onSendTest(tpl.nombre, phone.trim());
    setPhone('');
    setShowInput(false);
  };

  return showInput ? (
    <div className='flex items-center gap-2 justify-center'>
      <PhoneInput
        defaultCountry='PE'
        international
        value={phone}
        onChange={(value) => setPhone(value ?? '')}
        className='flex items-center border border-gray-300 rounded-lg px-2 py-1.5 text-sm text-gray-800 focus-within:border-green-400 w-52'
        numberInputProps={{ className: 'flex-1 outline-none bg-transparent text-gray-900 ml-1 w-24' }}
      />
      <button
        onClick={handleSend}
        disabled={isSendingTest || !phone.trim()}
        className='px-3 py-1.5 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 disabled:opacity-50 flex items-center gap-1'>
        {isSendingTest ? <CircularProgress size={12} sx={{ color: 'white' }} /> : null}
        Enviar
      </button>
      <button
        onClick={() => { setShowInput(false); setPhone(''); }}
        className='text-gray-500 hover:text-gray-700 text-sm font-bold'>
        ✕
      </button>
    </div>
  ) : (
    <button
      onClick={() => setShowInput(true)}
      title='Enviar plantilla de prueba a un número'
      className='text-green-700 text-sm font-medium underline hover:text-green-900'>
      Enviar prueba
    </button>
  );
};

export const ModalGestionPlantillas = ({ open, onClose }: Props) => {
  useEscapeKey(open, onClose);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
    statusOpen,
    setStatusOpen,
    selectedTemplate,
    handleOpenStatus,
    sendTest,
    isSendingTest,
  } = useWhatsAppTemplates();

  const totalPages = Math.ceil(templates.length / pageSize);
  const paginatedTemplates = templates.slice((page - 1) * pageSize, page * pageSize);

  const handlePageSize = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <CustomModal open={open} onClose={onClose} width='90%'>
      <div className='h-[80vh] flex flex-col gap-4 mt-2 w-full'>

        {/* Header — pr-10 evita solaparse con el botón de cerrar del modal */}
        <div className='flex items-start justify-between pr-10'>
          <div>
            <h3 className='font-semibold text-2xl text-blue-500'>
              Gestionar plantillas WhatsApp
            </h3>
            <p className='text-base text-gray-600 mt-1'>
              {templates.length} plantilla(s) registrada(s) en Meta Business
            </p>
          </div>
          <button
            onClick={() => setCreateOpen(true)}
            className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap mt-1'>
            + Nueva plantilla
          </button>
        </div>

        {/* Tabla */}
        <div className='flex-1 min-h-0 overflow-y-auto'>
          {isFetching ? (
            <div className='flex justify-center items-center h-full py-10'>
              <CircularProgress size={36} />
            </div>
          ) : (
            <Table size='small'>
              <TableHead>
                <TableRow>
                  {['Nombre', 'Categoría', 'Idioma', 'Estado', 'Acciones'].map((col) => (
                    <CustomTableCell key={col} align='center'>
                      <span className='text-sm font-semibold text-gray-700'>{col}</span>
                    </CustomTableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTemplates.length === 0 ? (
                  <TableRow>
                    <CustomTableCell colSpan={5} align='center'>
                      <span className='text-base text-gray-500 py-6 block'>
                        No hay plantillas registradas
                      </span>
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
                        <div className='flex items-center justify-center gap-4 flex-wrap'>
                          <button
                            onClick={() => handleOpenStatus(tpl)}
                            className='text-blue-600 text-sm font-medium underline hover:text-blue-800'>
                            Ver estado
                          </button>

                          {tpl.estado === 'APPROVED' && (
                            <TestRow
                              tpl={tpl}
                              onSendTest={(nombre, telefono) => sendTest({ nombre, telefono })}
                              isSendingTest={isSendingTest}
                            />
                          )}

                          <button
                            onClick={() => remove(tpl.nombre)}
                            disabled={isDeleting}
                            className='text-red-600 text-sm font-medium underline hover:text-red-800 disabled:opacity-40'>
                            Eliminar
                          </button>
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
        {templates.length > 0 && (
          <div className='flex justify-between items-center pt-2 border-t border-gray-100'>
            <TotalElementSelect
              totalElement={templates.length}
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
    </CustomModal>
  );
};
