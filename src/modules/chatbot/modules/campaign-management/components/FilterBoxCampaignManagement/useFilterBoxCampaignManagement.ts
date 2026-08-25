import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import ExcelJS from 'exceljs';
import { campaignManagementSchema, CampaignManagementSchema } from '../../schemas/campaign-management.schema';
import { createCampaign, getCampaigns, sendCampaign } from '../../services/campaign-management.service';
import { CampaignCreateRequest, CampaignResponse } from '../../interfaces/campaign.interface';
import { useCampaignFilterStore } from '../../store/useCampaignFilterStore';

const isGatewayTimeout = (error: any) =>
  error?.status === 504 || error?.status === 502 || error?.code === 'ECONNABORTED';

const isoToLocalStr = (iso: string): string => {
  const [datePart, timePart] = iso.split('T');
  const [y, mo, d] = datePart.split('-');
  if (!timePart) return `${d}/${mo}/${y}`;
  const time = timePart.replace(/Z.*$/, '').replace(/[+-].*$/, '');
  const [h, m] = time.split(':');
  return `${d}/${mo}/${y} ${h}:${m}`;
};

const STATUS_LABELS: Record<string, string> = {
  BORRADOR:      'Borrador',
  PENDIENTE:     'Pendiente',
  ENVIANDO:      'Enviando',
  ENVIADO:       'Enviado',
  ERROR_PARCIAL: 'Error parcial',
  CANCELADA:     'Cancelada',
};

const HEADER_COLOR = '1164E7';
const ALT_ROW_COLOR = 'EFF4FF';

const buildExcel = async (campaigns: CampaignResponse[]): Promise<Blob> => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Grupo Coril';
  workbook.created = new Date();

  const sheet = workbook.addWorksheet('Campañas', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });

  sheet.columns = [
    { header: 'ID',              key: 'id',            width: 8  },
    { header: 'Nombre',          key: 'nombre',        width: 30 },
    { header: 'Asunto',          key: 'asunto',        width: 35 },
    { header: 'Descripción',     key: 'descripcion',   width: 40 },
    { header: 'Total clientes',  key: 'totalClientes', width: 16 },
    { header: 'Enviados',        key: 'enviados',      width: 12 },
    { header: 'Errores',         key: 'errores',       width: 12 },
    { header: 'Estado',          key: 'estado',        width: 16 },
    { header: 'Fecha de envío',  key: 'fechaEnvio',    width: 22 },
    { header: 'Plantilla',       key: 'plantilla',     width: 25 },
    { header: 'Creado por',      key: 'creadoPor',     width: 20 },
    { header: 'Creado en',       key: 'creadoEn',      width: 22 },
  ];

  // Estilo encabezado
  const headerRow = sheet.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${HEADER_COLOR}` } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.border = {
      bottom: { style: 'thin', color: { argb: 'FFFFFFFF' } },
    };
  });

  // Filas de datos
  campaigns.forEach((c, idx) => {
    const row = sheet.addRow({
      id:           c.id,
      nombre:       c.nombre ?? '',
      asunto:       c.asunto ?? '',
      descripcion:  c.descripcion ?? '',
      totalClientes: c.totalClientes ?? 0,
      enviados:     c.enviados ?? 0,
      errores:      c.errores ?? 0,
      estado:       STATUS_LABELS[c.estado] ?? c.estado,
      fechaEnvio:   c.fechaEnvio ? isoToLocalStr(c.fechaEnvio) : '',
      plantilla:    c.templateNombre ?? '',
      creadoPor:    c.creadoPor ?? '',
      creadoEn:     c.creadoEn ? isoToLocalStr(c.creadoEn) : '',
    });

    // Filas alternas con fondo suave
    if (idx % 2 === 1) {
      row.eachCell((cell) => {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${ALT_ROW_COLOR}` } };
      });
    }

    row.eachCell((cell) => {
      cell.alignment = { vertical: 'middle', wrapText: false };
      cell.border = {
        bottom: { style: 'hair', color: { argb: 'FFDDDDDD' } },
      };
    });

    row.height = 22;
  });

  // Autofiltro en encabezado
  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to:   { row: 1, column: sheet.columns.length },
  };

  const buffer = await workbook.xlsx.writeBuffer();
  return new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
};

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const useFilterBoxCampaignManagement = () => {
  const queryClient = useQueryClient();
  const { filters, setFilters, resetFilters } = useCampaignFilterStore();
  const [isExporting, setIsExporting] = useState(false);

  const { control, handleSubmit, reset } = useForm<CampaignManagementSchema>({
    resolver: yupResolver(campaignManagementSchema),
    defaultValues: { nombre: '', estado: '', fechaEnvio: '' },
  });

  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: ({ body, pdf }: { body: CampaignCreateRequest; pdf?: File }) =>
      createCampaign(body, pdf),
    onSuccess: () => {
      toast.success('Campaña creada correctamente');
      queryClient.invalidateQueries({ queryKey: ['campaigns-all'] });
      reset();
    },
    onError: (error: any) => {
      toast.error(error.message ?? 'Error al crear la campaña');
    },
  });

  const onSubmit = (data: CampaignManagementSchema) => {
    setFilters({
      nombre:     data.nombre ?? '',
      estado:     data.estado ?? '',
      fechaEnvio: data.fechaEnvio ?? '',
    });
  };

  const handleLimpiar = () => {
    reset();
    resetFilters();
  };

  const handleCreate = (body: CampaignCreateRequest, pdf?: File, onSuccess?: () => void, enviarAhora?: boolean) => {
    create({ body, pdf }, {
      onSuccess: (response) => {
        onSuccess?.();
        if (enviarAhora && response?.data?.id) {
          sendCampaign(response.data.id)
            .catch((err) => {
              if (!isGatewayTimeout(err)) toast.error(err.message ?? 'Error al enviar la campaña');
            })
            .finally(() => queryClient.invalidateQueries({ queryKey: ['campaigns-all'] }));
        }
      },
    });
  };

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const res = await getCampaigns(0, 5000);
      const all: CampaignResponse[] = res.data?.content ?? [];

      const filtered = all.filter((c) => {
        if (filters.nombre    && !c.nombre.toLowerCase().includes(filters.nombre.toLowerCase())) return false;
        if (filters.estado    && c.estado !== filters.estado) return false;
        if (filters.fechaEnvio && !c.fechaEnvio?.startsWith(filters.fechaEnvio)) return false;
        return true;
      });

      if (filtered.length === 0) {
        toast.info('No hay campañas para exportar con los filtros actuales');
        return;
      }

      const blob = await buildExcel(filtered);
      const date = new Date().toISOString().split('T')[0];
      downloadBlob(blob, `campanas_${date}.xlsx`);
      toast.success(`${filtered.length} campaña(s) exportadas`);
    } catch {
      toast.error('Error al exportar las campañas');
    } finally {
      setIsExporting(false);
    }
  };

  return {
    control,
    isCreating,
    isExporting,
    handleSubmit: handleSubmit(onSubmit),
    handleLimpiar,
    handleCreate,
    handleExport,
  };
};
