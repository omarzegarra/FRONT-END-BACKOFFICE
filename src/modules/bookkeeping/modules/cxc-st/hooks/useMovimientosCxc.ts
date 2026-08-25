import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { movimientosCxcSchema, MovimientosCxcSchema } from '../schemas/movimientos-cxc.schema';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { getPatrimonios, buscarMovimientosCxc } from '../services/movimientos-cxc.service';
import { IMovimientoCxc } from '../interfaces/movimientos-cxc.interface';
import { useState } from 'react';

export const MONEDAS = [
    { value: '0', label: 'Todos' },
    { value: '1', label: 'Soles (PEN)' },
    { value: '2', label: 'Dólares (USD)' },
];

export const useMovimientosCxc = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const [resultados, setResultados] = useState<IMovimientoCxc[]>([]);

    const {
        control,
        handleSubmit,
        watch,
        formState: { isValid },
    } = useForm<MovimientosCxcSchema>({
        resolver: yupResolver(movimientosCxcSchema),
        mode: 'onChange',
        defaultValues: {
            moneda: '0',
        },
    });

    const watchDateFrom = watch('dateFrom');

    const { data: patrimonios = [], isFetching: isFetchingPatrimonios } = useQuery({
        queryKey: ['cxc-st-patrimonios'],
        queryFn: async () => {
            const res = await getPatrimonios();
            return (res.body?.lst || []).map((p) => {
                const codPadded = String(p.codSubg).padStart(3, '0');
                return {
                    value: String(p.codEmp),
                    label: `${codPadded} - ${p.nomEmp}`,
                };
            });
        },
    });

    const onSubmit = async (data: MovimientosCxcSchema) => {
        try {
            setLoader(true);
            const res = await buscarMovimientosCxc({
                libreria: 'PATRIM000',
                codEmp: data.patrimonio,
                fchDsd: data.dateFrom,
                fchHst: data.dateTo,
                codMoneda: Number(data.moneda),
            });
            setResultados(res.body?.lst || []);
            if ((res.body?.lst || []).length === 0) {
                toast.info('No se encontraron movimientos para los filtros seleccionados.');
            }
        } catch (error) {
            toast.error('Ocurrió un error al buscar los movimientos.');
        } finally {
            setLoader(false);
        }
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        watchDateFrom,
        patrimonios,
        isFetchingPatrimonios,
        resultados,
    };
};
