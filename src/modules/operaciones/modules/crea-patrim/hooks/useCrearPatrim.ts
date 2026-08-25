import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ClienteItem, CrearPatrimFormData, PatrimonioListItem } from '../interfaces/crea-patrim.interface';
import { consultarRucCrearPatrim, crearPatrimonio, getClienteSab, getClientesCrearPatrim, listarPatrimonios } from '../services/crea-patrim.service';
import { generarPeriodos } from '../utils/periodos.utils';
import { useAuthStore } from '@global/store/auth/useAuthStore';

const getTodayFormatted = (): string => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = String(now.getFullYear());
    return `${dd}${mm}${yyyy}`;
};

const extractNomCorto = (nomCompleto: string): string => {
    const upper = nomCompleto.toUpperCase().trim();
    const prefixes = ['PATRIMONIO EN FIDEICOMISO', 'PAT. EN FIDEICOMISO', 'PAT. EN FID.', 'PATR. EN FID.'];
    let keyName = '';

    let foundPrefix = false;
    for (const prefix of prefixes) {
        if (upper.startsWith(prefix)) {
            const rest = nomCompleto.substring(prefix.length).trim();
            keyName = rest.split(/[-,]/)[0].trim();
            foundPrefix = true;
            break;
        }
    }

    if (!foundPrefix) {
        keyName = nomCompleto.split(',')[0].trim();
    }

    return `PATR. EN FID. ${keyName}`.substring(0, 30);
};

export const useCrearPatrim = () => {
    const [clientes, setClientes] = useState<ClienteItem[]>([]);
    const [loadingClientes, setLoadingClientes] = useState(false);
    const [loadingSunat, setLoadingSunat] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const [patrimonios, setPatrimonios] = useState<PatrimonioListItem[]>([]);
    const [loadingPatrimonios, setLoadingPatrimonios] = useState(false);
    const [codClienteSab, setCodClienteSab] = useState<string | null>(null);
    const [sabError, setSabError] = useState<string | null>(null);
    const isFirstRender = useRef(true);

    const userCode = useAuthStore((state) => state.user);

    const {
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isValid },
    } = useForm<CrearPatrimFormData>({
        mode: 'onChange',
        defaultValues: {
            ruc: '',
            nombrePatrimonio: '',
            periodo: '',
            codigoCliente: '',
            patrimonioModelo: 'PATRIM000',
        },
    });

    const watchedRuc = useWatch({ control, name: 'ruc' });
    const watchedAll = useWatch({ control });

    const isFormComplete = Boolean(
        (watchedAll.ruc?.length ?? 0) === 11 &&
        watchedAll.nombrePatrimonio?.trim() &&
        watchedAll.periodo &&
        watchedAll.codigoCliente &&
        watchedAll.patrimonioModelo &&
        codClienteSab
    );

    const periodos = useMemo(() => generarPeriodos(), []);

    const patrimonioOpciones = useMemo(() => {
        const base = [{ value: 'PATRIM000', label: 'PATRIM000', codsubg: '000' }];
        const fromApi = patrimonios.map((p) => ({
            value: p.libreria,
            label: p.libreria,
            codsubg: p.codsubg,
        }));
        const all = [...base, ...fromApi];
        // deduplicar por value
        return all.filter((item, idx, arr) => arr.findIndex((x) => x.value === item.value) === idx);
    }, [patrimonios]);

    const fetchPatrimonios = useCallback(async () => {
        setLoadingPatrimonios(true);
        try {
            const response = await listarPatrimonios();
            if (response.success) {
                setPatrimonios(response.data);
            }
        } catch (error) {
            console.error('❌ Error al listar patrimonios:', error);
        } finally {
            setLoadingPatrimonios(false);
        }
    }, []);

    const consultarRuc = useCallback(async (ruc: string) => {
        if (ruc.length !== 11) return;
        setLoadingSunat(true);
        try {
            const response = await consultarRucCrearPatrim(ruc);
            if (response.success && response.data?.data?.nombre_o_razon_social) {
                setValue('nombrePatrimonio', response.data.data.nombre_o_razon_social, { shouldValidate: true });
            }
        } catch (error) {
            console.error('❌ Error consultando RUC:', error);
        } finally {
            setLoadingSunat(false);
        }
    }, [setValue]);

    const fetchClientesByRuc = useCallback(async (ruc: string) => {
        setLoadingClientes(true);
        try {
            const response = await getClientesCrearPatrim(ruc);
            if (response.success) {
                setClientes(response.data);
                if (response.data.length > 0) {
                    setValue('codigoCliente', response.data[0].codigoCliente, { shouldValidate: true });
                }
            }
        } catch (error) {
            console.error('❌ Error cargando clientes por RUC:', error);
        } finally {
            setLoadingClientes(false);
        }
    }, [setValue]);

    const fetchClienteSab = useCallback(async (ruc: string) => {
        setCodClienteSab(null);
        setSabError(null);
        try {
            const response = await getClienteSab(ruc);
            if (response.success && response.data?.cclie06) {
                setCodClienteSab(response.data.cclie06);
            } else {
                setSabError('También debe existir en la SAB el cliente.');
            }
        } catch (error) {
            console.error('❌ Error consultando cliente SAB:', error);
            setSabError('También debe existir en la SAB el cliente.');
        }
    }, []);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (watchedRuc.length === 11) {
            consultarRuc(watchedRuc);
            fetchClientesByRuc(watchedRuc);
            fetchClienteSab(watchedRuc);
        } else {
            setCodClienteSab(null);
            setSabError(null);
        }
    }, [watchedRuc, consultarRuc, fetchClientesByRuc, fetchClienteSab]);

    useEffect(() => {
        const loadClientes = async () => {
            setLoadingClientes(true);
            try {
                const response = await getClientesCrearPatrim();
                if (response.success && response.data.length > 0) {
                    setClientes(response.data);
                }
            } catch (error) {
                console.error('❌ Error cargando clientes:', error);
            } finally {
                setLoadingClientes(false);
            }
        };
        loadClientes();
    }, []);

    useEffect(() => {
        fetchPatrimonios();
    }, [fetchPatrimonios]);

    const onSubmit = async (data: CrearPatrimFormData) => {
        const [mes, anio] = data.periodo.split('-');
        const selectedPatrim = patrimonioOpciones.find((p) => p.value === data.patrimonioModelo);
        const rawCodsubg = selectedPatrim?.codsubg ?? '000';
        const body = {
            nomCompleto: data.nombrePatrimonio,
            fecha: getTodayFormatted(),
            usuario: userCode || 'USRWEB00',
            patCopia: rawCodsubg.padStart(3, '0'),
            mes,
            anio,
            nomCorto: extractNomCorto(data.nombrePatrimonio),
            codCliente: codClienteSab ?? data.codigoCliente,
        };

        setIsSaving(true);
        try {
            const response = await crearPatrimonio(body);
            setFeedback({
                type: response.success ? 'success' : 'error',
                message: response.message,
            });
            if (response.success) {
                reset();
                isFirstRender.current = true;
                fetchPatrimonios();
            }
        } catch (error: any) {
            setFeedback({
                type: 'error',
                message: error?.message || 'Ocurrió un error al crear el patrimonio.',
            });
        } finally {
            setIsSaving(false);
        }
    };

    const handleLimpiar = () => {
        reset();
        isFirstRender.current = true;
        setCodClienteSab(null);
        setSabError(null);
    };

    const closeFeedback = () => setFeedback(null);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleLimpiar,
        errors,
        isValid: isFormComplete,
        periodos,
        patrimonioOpciones,
        clientes,
        loadingClientes,
        loadingSunat,
        isSaving,
        feedback,
        closeFeedback,
        patrimonios,
        loadingPatrimonios,
        sabError,
    };
};
