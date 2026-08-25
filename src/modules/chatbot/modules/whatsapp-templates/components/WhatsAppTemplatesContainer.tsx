'use client';

import { CircularProgress } from '@mui/material';
import { TemplateResponse, TemplateStatus } from '../interfaces/template.interface';
import { ModalCreateTemplate } from './ModalCreateTemplate/ModalCreateTemplate';
import { ModalTemplateStatus } from './ModalTemplateStatus/ModalTemplateStatus';
import { useWhatsAppTemplates } from './useWhatsAppTemplates';

const STATUS_CONFIG: Record<TemplateStatus, { label: string; color: string }> = {
  PENDING:  { label: 'Pendiente',  color: 'bg-yellow-100 text-yellow-700' },
  APPROVED: { label: 'Aprobada',   color: 'bg-green-100 text-green-700' },
  REJECTED: { label: 'Rechazada',  color: 'bg-red-100 text-red-700' },
  PAUSED:   { label: 'Pausada',    color: 'bg-gray-100 text-gray-600' },
};

const StatusBadge = ({ status }: { status: string }) => {
  const cfg = STATUS_CONFIG[status as TemplateStatus] ?? { label: status, color: 'bg-gray-100 text-gray-600' };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
};

export const WhatsAppTemplatesContainer = () => {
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
  } = useWhatsAppTemplates();

  return (
    <div className='space-y-4'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='text-lg font-semibold text-gray-800'>Plantillas WhatsApp</h2>
          <p className='text-sm text-gray-500'>
            Gestiona las plantillas registradas en Meta Business para campañas de WhatsApp.
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2'>
          <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
          </svg>
          Nueva plantilla
        </button>
      </div>

      {/* Tabla */}
      <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
        {isFetching ? (
          <div className='flex justify-center items-center h-40'>
            <CircularProgress size={32} />
          </div>
        ) : templates.length === 0 ? (
          <div className='flex flex-col items-center justify-center h-40 gap-2 text-gray-400'>
            <svg className='w-10 h-10' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5}
                d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
            </svg>
            <p className='text-sm'>No hay plantillas registradas</p>
          </div>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead className='bg-gray-50 border-b border-gray-200'>
                <tr>
                  <th className='text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide'>Nombre</th>
                  <th className='text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide'>Categoría</th>
                  <th className='text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide'>Idioma</th>
                  <th className='text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide'>Estado</th>
                  <th className='text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide'>Acciones</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-100'>
                {templates.map((tpl: TemplateResponse) => (
                  <tr key={tpl.id ?? tpl.nombre} className='hover:bg-gray-50 transition-colors'>
                    <td className='px-4 py-3 font-mono text-xs text-gray-800'>{tpl.nombre}</td>
                    <td className='px-4 py-3 text-gray-600'>{tpl.categoria}</td>
                    <td className='px-4 py-3 text-gray-600 uppercase'>{tpl.idioma}</td>
                    <td className='px-4 py-3'>
                      <StatusBadge status={tpl.estado} />
                    </td>
                    <td className='px-4 py-3'>
                      <div className='flex justify-end gap-2'>
                        <button
                          onClick={() => handleOpenStatus(tpl)}
                          title='Ver estado actualizado'
                          className='p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors'>
                          <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                              d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                              d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                          </svg>
                        </button>
                        <button
                          onClick={() => remove(tpl.nombre)}
                          disabled={isDeleting}
                          title='Eliminar plantilla'
                          className='p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors disabled:opacity-40'>
                          <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                              d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    </div>
  );
};
