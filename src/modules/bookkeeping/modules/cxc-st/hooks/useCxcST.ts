import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { cxcSTSchema, CxcSTSchema } from '../schemas/cxc-st.schema';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { exportarCarteraCxc, descargarReporteDetraccion } from '../services/cxc-st.service';
import { downloadFile } from '@global/utils/donwloadFile.util';

export const useCxcST = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const {
        control,
        handleSubmit,
        watch,
        formState: { isValid },
    } = useForm<CxcSTSchema>({
        resolver: yupResolver(cxcSTSchema),
        mode: 'onChange',
    });

    const watchDateFrom = watch('dateFrom');

    const onSubmit = async (data: CxcSTSchema) => {
        try {
            setLoader(true);
            await exportarCarteraCxc(data.dateFrom, data.dateTo);
            toast.success('Enviado exitosamente.');
        } catch (error) {
            toast.error('Ocurrió un error al enviar.');
        } finally {
            setLoader(false);
        }
    };

    const onExport = async (data: CxcSTSchema) => {
        try {
            setLoader(true);
            const response = await descargarReporteDetraccion(data.dateFrom, data.dateTo);
            const fileName =
                response.headers['content-disposition']
                    ?.split('filename=')?.[1]
                    ?.replace(/"/g, '') || 'reporte-detraccion.xlsx';
            downloadFile(response.data, fileName);
            toast.success('Archivo descargado exitosamente.');
        } catch (error) {
            toast.error('Ocurrió un error al descargar el archivo.');
        } finally {
            setLoader(false);
        }
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleExport: handleSubmit(onExport),
        isValid,
        watchDateFrom,
    };
};
