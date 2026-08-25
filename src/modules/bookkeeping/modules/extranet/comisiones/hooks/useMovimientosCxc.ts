import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { movimientosCxcSchema, MovimientosCxcSchema } from '../schemas/movimientos-cxc.schema';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { getPatrimonios, buscarMovimientosCxc, IGetPatrimoniosResponse, IPatrimonioRaw } from '../services/movimientos-cxc.service';
import { IBuscarMovimientosResponse, IMovimientoCxc } from '../interfaces/movimientos-cxc.interface';
import { useState } from 'react';

export interface PatrimonioComisionOption {
    value: string;
    label: string;
    codemp: string;
    libreria: string;
    nomemp: string;
}

export const MONEDAS = [
    { value: '0', label: 'Todos' },
    { value: '1', label: 'Soles (PEN)' },
    { value: '2', label: 'Dolares (USD)' },
];

const getPatrimoniosList = (res: IGetPatrimoniosResponse): IPatrimonioRaw[] => {
    return res.data || res.lst || res.body?.lst || [];
};

const getMovimientosList = (res: IBuscarMovimientosResponse): IMovimientoCxc[] => {
    return res.data || res.lst || res.body?.lst || [];
};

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
    const watchPatrimonio = watch('patrimonio');

    const { data: patrimonios = [], isFetching: isFetchingPatrimonios } = useQuery<PatrimonioComisionOption[]>({
        queryKey: ['extranet-comisiones-patrimonios'],
        queryFn: async () => {
            const res = await getPatrimonios();
            return getPatrimoniosList(res).map((p) => {
                const codEmp = String(p.codEmp || (p as any).codemp || '');
                const codSubg = String(p.codSubg || (p as any).codsubg || codEmp).padStart(3, '0');
                const libreria = p.libreria || (p as any).LIBRERIA || `PATRIM${codSubg}`;
                const nomEmp = p.nomEmp || (p as any).nomemp || (p as any).NOMEMP || '';

                return {
                    value: codEmp,
                    label: `${codSubg} - ${nomEmp}`,
                    codemp: codEmp,
                    libreria,
                    nomemp: nomEmp,
                };
            });
        },
    });

    const selectedPatrimonio = patrimonios.find((patrimonio) => patrimonio.value === watchPatrimonio) || null;

    const onSubmit = async (data: MovimientosCxcSchema) => {
        try {
            setLoader(true);
            const res = await buscarMovimientosCxc({
                libreria: 'PATRIM000',
                codEmp: data.patrimonio,
                fchDsd: data.dateFrom,
                fchHst: data.dateTo,
                codMoneda: Number(data.moneda),
                soloSaldoVigente: true,
            });
            const movimientos = getMovimientosList(res);
            setResultados(movimientos);
            if (movimientos.length === 0) {
                toast.info('No se encontraron movimientos para los filtros seleccionados.');
            }
        } catch (error) {
            toast.error('Ocurrio un error al buscar los movimientos.');
        } finally {
            setLoader(false);
        }
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        watchDateFrom,
        selectedPatrimonio,
        patrimonios,
        isFetchingPatrimonios,
        resultados,
    };
};
