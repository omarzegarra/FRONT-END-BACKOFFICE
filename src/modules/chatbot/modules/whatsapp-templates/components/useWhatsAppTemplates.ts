import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  createTemplate,
  deleteTemplate,
  getCamposCliente,
  getTemplateStatus,
  listTemplates,
  sendTemplateTest,
} from '../services/whatsapp-template.service';
import { TemplateCreateSchema } from '../schemas/template.schema';
import { TemplateResponse } from '../interfaces/template.interface';

export const useWhatsAppTemplates = () => {
  const queryClient = useQueryClient();
  const [createOpen, setCreateOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateResponse | null>(null);

  const { data: templatesData, isFetching } = useQuery({
    queryKey: ['whatsapp-templates'],
    queryFn: async () => {
      const res = await listTemplates();
      return res.data ?? [];
    },
  });

  const { data: camposCliente = [] } = useQuery({
    queryKey: ['whatsapp-campos-cliente'],
    queryFn: async () => {
      const res = await getCamposCliente();
      return res.data ?? [];
    },
  });

  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: (data: TemplateCreateSchema) =>
      createTemplate({
        nombre: data.nombre,
        idioma: data.idioma ?? 'es',
        categoria: data.categoria as 'MARKETING' | 'UTILITY' | 'AUTHENTICATION',
        headerFormat: (data.headerFormat && data.headerFormat !== 'NONE')
          ? data.headerFormat as 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'
          : undefined,
        encabezado: data.encabezado,
        headerMediaUrl: data.headerMediaUrl,
        headerPublicUrl: data.headerPublicUrl,
        cuerpo: data.cuerpo,
        piePagina: data.piePagina,
        ejemplosCuerpo: data.ejemplosCuerpo,
      }),
    onSuccess: (res) => {
      toast.success(res.message ?? 'Plantilla enviada a revisión en Meta');
      queryClient.invalidateQueries({ queryKey: ['whatsapp-templates'] });
      setCreateOpen(false);
    },
    onError: (err: any) => {
      toast.error(err.message ?? 'Error al crear la plantilla');
    },
  });

  const { mutate: remove, isPending: isDeleting } = useMutation({
    mutationFn: (nombre: string) => deleteTemplate(nombre),
    onSuccess: () => {
      toast.success('Plantilla eliminada correctamente');
      queryClient.invalidateQueries({ queryKey: ['whatsapp-templates'] });
    },
    onError: (err: any) => {
      toast.error(err.message ?? 'Error al eliminar la plantilla');
    },
  });

  const { mutate: refreshStatus } = useMutation({
    mutationFn: (nombre: string) => getTemplateStatus(nombre),
    onSuccess: (res) => {
      setSelectedTemplate(res.data);
      setStatusOpen(true);
      queryClient.invalidateQueries({ queryKey: ['whatsapp-templates'] });
    },
    onError: (err: any) => {
      toast.error(err.message ?? 'Error al consultar el estado');
    },
  });

  const handleOpenStatus = (template: TemplateResponse) => {
    refreshStatus(template.nombre);
  };

  const { mutate: sendTest, isPending: isSendingTest } = useMutation({
    mutationFn: ({ nombre, telefono, bodyVars }: { nombre: string; telefono: string; bodyVars?: string[] }) =>
      sendTemplateTest(nombre, telefono, bodyVars),
    onSuccess: (res) => {
      toast.success(res.message ?? 'Mensaje de prueba enviado correctamente');
    },
    onError: (err: any) => {
      toast.error(err.message ?? 'Error al enviar el mensaje de prueba');
    },
  });

  return {
    templates: templatesData ?? [],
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
  };
};
