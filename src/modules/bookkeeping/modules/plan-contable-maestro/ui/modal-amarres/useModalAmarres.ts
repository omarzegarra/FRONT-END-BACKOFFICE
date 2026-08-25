import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { getCuentasMaestrasList } from "../../service/plan-contable-maestro.service";
import { cargarExcelAmarres, descargarFormatoAmarres, getAmarresList, updateAmarre } from "../../service/amarres.service";
import { toast } from "react-toastify";

interface AmarreItem {
    id: number;
    ctactb: string;
    ctaama: string | null;
    ctarel: string | null;
}

interface CuentaOption {
    id: string;
    label: string;
}

const PAGE_SIZE = 20;
const CTAREL_DEFAULT = '7911010000';

export const useModalAmarres = (open?: boolean, onClose?: () => void) => {
    const queryClient = useQueryClient();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [page, setPage] = useState(1);
    const [selectedAmarre, setSelectedAmarre] = useState<AmarreItem | null>(null);
    const [openAsignacion, setOpenAsignacion] = useState(false);
    const [searchCtaama, setSearchCtaama] = useState('');
    const [searchCtarel, setSearchCtarel] = useState('');

    const { control, handleSubmit, reset } = useForm({
        defaultValues: {
            ctaama: '' as string,
            ctarel: '' as string,
        }
    });

    // Lista paginada
    const { data: amarresData, isFetching: isFetchingAmarres } = useQuery({
        queryKey: ['get-amarres', page],
        queryFn: () => getAmarresList({ page, size: PAGE_SIZE }),
        enabled: !!open,
        select: (res) => ({
            items: (res.data?.items ?? []).map((c: any) => ({
                id: c.id as number,
                ctactb: String(c.ctactb ?? ''),
                ctaama: c.ctaama ? String(c.ctaama) : null,
                ctarel: c.ctarel ? String(c.ctarel) : null,
            })) as AmarreItem[],
            pagination: res.data?.pagination,
        }),
    });

    // Cuentas 6 — filtro "inicia con" en frontend
    const { data: cuentas6Raw, isFetching: isFetchingCuentas6 } = useQuery({
        queryKey: ['get-cuentas-rubro6'],
        queryFn: () => getCuentasMaestrasList({ page: 1, size: 200, cuenta: '6' }),
        enabled: openAsignacion,
        select: (res) => (res.data?.items ?? []).map((c: any) => ({
            value: String(c.ctactb ?? c.cuenta),   // <-- value, no id
            label: `${c.ctactb ?? c.cuenta} - ${c.nombreCuenta ?? c.nomcta}`,
        })),
    });

    // Cuentas 7 — filtro "inicia con" en frontend
    const { data: cuentas7Raw, isFetching: isFetchingCuentas7 } = useQuery({
        queryKey: ['get-cuentas-rubro7'],
        queryFn: () => getCuentasMaestrasList({ page: 1, size: 200, cuenta: '7' }),
        enabled: openAsignacion,
        select: (res) => (res.data?.items ?? []).map((c: any) => ({
            value: String(c.ctactb ?? c.cuenta),   // <-- value, no id
            label: `${c.ctactb ?? c.cuenta} - ${c.nombreCuenta ?? c.nomcta}`,
        })),
    });

    // Filtro "inicia con" aplicado en frontend
    const cuentas6 = (cuentas6Raw ?? []).filter(c =>
        !searchCtaama || c.value.startsWith(searchCtaama)
    );
    const cuentas7 = (cuentas7Raw ?? []).filter(c =>
        !searchCtarel || c.value.startsWith(searchCtarel)
    );

    // Guardar asignación individual
    const { mutate: guardarAsignacion, isPending: isGuardando } = useMutation({
        mutationFn: (data: { ctaama: string; ctarel: string }) =>
            updateAmarre(selectedAmarre!.id, {
                ctactb: selectedAmarre?.ctactb ? Number(selectedAmarre.ctactb) : null,
                ctaama: Number(data.ctaama),
                ctarel: Number(data.ctarel),
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['get-amarres'] });
            toast.success('Amarre guardado correctamente');
            handleCloseAsignacion();
        },
        onError: () => toast.error('Error al guardar el amarre'),
    });

    // Descargar excel
    const { mutate: descargarExcel, isPending: isDescargando } = useMutation({
        mutationFn: descargarFormatoAmarres,
        onSuccess: ({ data }) => {
            const url = URL.createObjectURL(data);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'amarres_contables.xlsx';
            a.click();
            URL.revokeObjectURL(url);
        },
        onError: () => toast.error('Error al descargar el formato'),
    });

    // Cargar excel
    const { mutate: cargarExcel, isPending: isCargando } = useMutation({
        mutationFn: (file: File) => {
            const form = new FormData();
            form.append('file', file);
            return cargarExcelAmarres(form);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['get-amarres'] });
            toast.success('Carga masiva completada');
        },
        onError: () => toast.error('Error al cargar el archivo'),
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) cargarExcel(file);
        // reset input para permitir subir el mismo archivo de nuevo
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleOpenAsignacion = (amarre: AmarreItem) => {
        setSelectedAmarre(amarre);
        reset({
            ctaama: amarre.ctaama ?? '',
            ctarel: amarre.ctarel ?? CTAREL_DEFAULT,
        });
        setOpenAsignacion(true);
    };

    const handleCloseAsignacion = () => {
        setOpenAsignacion(false);
        setSelectedAmarre(null);
        reset();
    };

    const onSubmitAsignacion = handleSubmit((data) => {
        if (!data.ctaama || !data.ctarel) {
            toast.error('Debe seleccionar ambas cuentas');
            return;
        }
        guardarAsignacion({
            ctaama: data.ctaama as string,
            ctarel: data.ctarel as string,
        });
    });

    return {
        amarres: amarresData?.items ?? [],
        pagination: amarresData?.pagination,
        isFetchingAmarres,
        page,
        setPage,

        openAsignacion,
        selectedAmarre,
        handleOpenAsignacion,
        handleCloseAsignacion,
        onSubmitAsignacion,
        isGuardando,

        control,
        cuentas6,
        cuentas7,
        isFetchingCuentas6,
        isFetchingCuentas7,
        setSearchCtaama,
        setSearchCtarel,

        descargarExcel,
        isDescargando,
        isCargando,
        fileInputRef,
        handleFileChange,
    };
};