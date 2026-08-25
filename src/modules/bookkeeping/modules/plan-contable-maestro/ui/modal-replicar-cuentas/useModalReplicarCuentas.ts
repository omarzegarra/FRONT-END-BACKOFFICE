import { useModal } from "@global/hooks/useModal";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { getDetalleReplicacionMasiva, getProgresoReplicacionMasiva, iniciarReplicacionMasiva } from "../../service/replicacion.service";
import { IProgresoReplicacionMasiva, IReplicacionMasivaDetalleItem } from "../../interface/replicacion.interface";

export interface ICuentaSeleccionada {
    id: number;
    cuenta: string;
    nombreCuenta: string;
    estado: string;
}

interface IOption {
    label: string;
    value: string;
}

interface IReplicarCuentaForm {
    patrimonioBusqueda: string;
}

const POLLING_INTERVAL = 3000;

const normalizeText = (value?: string) =>
    String(value ?? "").trim().toLowerCase();

export const useModalReplicarCuentas = (
    onClose?: () => void,
    open?: boolean,
    cuentasSeleccionadas: ICuentaSeleccionada[] = [],
    cantCuentas?: string,
    patrimonioList: IOption[] = [],
    cuentasList: IOption[] = []
) => {
    const { control, handleSubmit, reset } = useForm<IReplicarCuentaForm>({
        defaultValues: { patrimonioBusqueda: "" },
    });

    const confirmationModal = useModal();

    const [searchPatrimonio, setSearchPatrimonio] = useState("");
    const [patrimoniosSeleccionados, setPatrimoniosSeleccionados] = useState<string[]>([]);

    const [idLote, setIdLote] = useState<number | null>(null);
    const [progreso, setProgreso] = useState<IProgresoReplicacionMasiva | null>(null);
    const [detalle, setDetalle]   = useState<IReplicacionMasivaDetalleItem[]>([]);
    const [loadingDetalle, setLoadingDetalle] = useState(false);
    const [isReplicando, setIsReplicando] = useState(false);

    const pollingRef = useRef<NodeJS.Timeout | null>(null);

    const stopPolling = () => {
        if (pollingRef.current) {
            clearInterval(pollingRef.current);
            pollingRef.current = null;
        }
    };

    const patrimoniosDestino = useMemo(
        () => patrimonioList,
        [patrimonioList]
    );

    const patrimoniosFiltrados = useMemo(() => {
        const term = normalizeText(searchPatrimonio);
        if (term.length < 2) return patrimoniosDestino;
        return patrimoniosDestino.filter(
            (patrimonio) =>
                normalizeText(patrimonio.label).includes(term) ||
                normalizeText(patrimonio.value).includes(term)
        );
    }, [patrimoniosDestino, searchPatrimonio]);

    const selectedPatrimonios = useMemo(
        () => patrimoniosDestino.filter((p) =>
            patrimoniosSeleccionados.includes(p.value)
        ),
        [patrimoniosDestino, patrimoniosSeleccionados]
    );

    const allSelected =
        patrimoniosDestino.length > 0 &&
        patrimoniosSeleccionados.length === patrimoniosDestino.length;

    const isIndeterminate =
        patrimoniosSeleccionados.length > 0 && !allSelected;

    const cargarDetalle = async (loteId: number, estado?: string) => {
        setLoadingDetalle(true);
        try {
            const response = await getDetalleReplicacionMasiva(loteId, {
                page: 0,
                size: 100,
                ...(estado ? { estado } : {}),
            });
            setDetalle(response.data?.items ?? []);
        } finally {
            setLoadingDetalle(false);
        }
    };

    const consultarProgreso = async (loteId: number) => {
        const response = await getProgresoReplicacionMasiva(loteId);
        const data = response.data;
        setProgreso(data);

        if (data.estado === "FINALIZADO" || data.estado === "ERROR") {
            stopPolling();
            await cargarDetalle(loteId);
        }
    };

    const iniciarPolling = (loteId: number) => {
        stopPolling();
        consultarProgreso(loteId);
        pollingRef.current = setInterval(
            () => consultarProgreso(loteId),
            POLLING_INTERVAL
        );
    };

    const handleSearchPatrimonio = (value: string) => setSearchPatrimonio(value);

    const handleTogglePatrimonio = (patrimonioValue: string) => {
        setPatrimoniosSeleccionados((current) =>
            current.includes(patrimonioValue)
                ? current.filter((v) => v !== patrimonioValue)
                : [...current, patrimonioValue]
        );
    };

    const handleToggleAllPatrimonios = () => {
        setPatrimoniosSeleccionados((current) =>
            current.length === patrimoniosDestino.length
                ? []
                : patrimoniosDestino.map((p) => p.value)
        );
    };

    const handleCancel = () => onClose?.();

    const onSubmit = () => {
        if (selectedPatrimonios.length === 0) return;
        confirmationModal.openModal();
    };

    const handleConfirmReplicar = async () => {
        if (selectedPatrimonios.length === 0) {
            toast.warning("Seleccione al menos un patrimonio destino");
            return;
        }

        confirmationModal.closeModal();
        setIsReplicando(true);

        try {
            const response = await iniciarReplicacionMasiva({
                ids: cuentasSeleccionadas.map((c) => c.id),
                patrimoniosDestino: selectedPatrimonios.map((p) => p.value),
            });

            const loteId: number = response.data?.idLote;
            setIdLote(loteId);
            setProgreso({
                idLote: loteId,
                estado: "PENDIENTE",
                totalSolicitado: cuentasSeleccionadas.length,
                totalEncolado: response.data?.totalEncolado ?? 0,
                totalProcesado: 0,
                totalOk: 0,
                totalError: 0,
                totalOmitido: response.data?.totalOmitido ?? 0,
                porcentaje: 0,
                mensajeError: null,
            });

            iniciarPolling(loteId);
        } catch (error: any) {
            toast.error(error?.message || "Error al iniciar la replicación");
        } finally {
            setIsReplicando(false);
        }
    };

    const resetModal = () => {
        reset({ patrimonioBusqueda: "" });
        setSearchPatrimonio("");
        setPatrimoniosSeleccionados([]);
        setIdLote(null);
        setProgreso(null);
        setDetalle([]);
        confirmationModal.closeModal();
        stopPolling();
    };

    useEffect(() => {
        if (!open) return;
        resetModal();
    }, [open]);

    useEffect(() => {
        return () => stopPolling();
    }, []);

    const handleCerrar = () => {
        stopPolling();
        onClose?.();
    };

    const enCurso =
        progreso?.estado === "PENDIENTE" ||
        progreso?.estado === "EN_PROCESO";

    const finalizado =
        progreso?.estado === "FINALIZADO" ||
        progreso?.estado === "ERROR";

    const porcentaje = Number(progreso?.porcentaje ?? 0);

    return {
        // form
        handleSubmit: handleSubmit(onSubmit),
        control,
        // modal confirmación
        confirmationModal,
        // listas
        patrimoniosDestino,
        patrimoniosFiltrados,
        selectedPatrimonios,
        patrimoniosSeleccionados,
        allSelected,
        isIndeterminate,
        searchPatrimonio,
        // handlers selección
        handleSearchPatrimonio,
        handleTogglePatrimonio,
        handleToggleAllPatrimonios,
        handleCancel,
        // replicación
        isReplicando,
        handleConfirmReplicar,
        // progreso
        idLote,
        progreso,
        porcentaje,
        enCurso,
        finalizado,
        detalle,
        loadingDetalle,
        handleCerrar,
        cargarDetalle
    };
};