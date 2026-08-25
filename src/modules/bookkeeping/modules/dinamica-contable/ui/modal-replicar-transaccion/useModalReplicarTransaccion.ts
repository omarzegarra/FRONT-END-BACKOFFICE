import { useModal } from "@global/hooks/useModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { replicarDinamicaContableTransaccion } from "../../service/dinamica-contable.service";
import { toast } from "react-toastify";
import { IReplicarDinamicaContableTransaccionResponse } from "../../interface/dinamica-contable.interface";

interface IOption {
    label: string;
    value: string;
}

interface IReplicarTransaccionForm {
    patrimonioBusqueda: string;
}

const normalizeText = (value?: string) => String(value ?? "").trim().toLowerCase();

export const useModalReplicarTransaccion = (
    onClose?: () => void,
    open?: boolean,
    transaccionSeleccionada?: string,
    patrimonioSeleccionado?: string,
    monedaSeleccionada?: string,
    patrimonioList: IOption[] = [],
    transaccionList: IOption[] = []
) => {
    const { control, handleSubmit, reset } = useForm<IReplicarTransaccionForm>({
        defaultValues: {
            patrimonioBusqueda: "",
        },
    });

    const confirmationModal = useModal();
    const [searchPatrimonio, setSearchPatrimonio] = useState("");
    const [patrimoniosSeleccionados, setPatrimoniosSeleccionados] = useState<string[]>([]);

    const queryClient = useQueryClient();

    const [resultadoReplicacion, setResultadoReplicacion] = useState<IReplicarDinamicaContableTransaccionResponse | null>(null);

    const patrimonioOrigen = useMemo(
        () => patrimonioList.find((patrimonio) => patrimonio.value === patrimonioSeleccionado),
        [patrimonioList, patrimonioSeleccionado]
    );

    const patrimoniosDestino = useMemo(
        () => patrimonioList.filter((patrimonio) => patrimonio.value !== patrimonioSeleccionado),
        [patrimonioList, patrimonioSeleccionado]
    );

    const { mutate: replicarTransaccion, isPending: isReplicando } = useMutation({
        mutationKey: ["replicar-dinamica-contable-transaccion"],
        mutationFn: replicarDinamicaContableTransaccion,
        onSuccess: (data) => {
            setResultadoReplicacion(data);
            confirmationModal.closeModal();
            toast.success("Transacción replicada correctamente");
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
        },
        onError: (error: any) => {
            toast.error(error?.message || "Error al replicar la transaccion");
        },
    });

    const patrimoniosFiltrados = useMemo(() => {
        const term = normalizeText(searchPatrimonio);
        if (term.length < 2) return patrimoniosDestino;

        return patrimoniosDestino.filter((patrimonio) =>
            normalizeText(patrimonio.label).includes(term) ||
            normalizeText(patrimonio.value).includes(term)
        );
    }, [patrimoniosDestino, searchPatrimonio]);

    const transaccionLabel = useMemo(() => {
        const raw = String(transaccionSeleccionada ?? "").trim();
        if (!raw) return "-";

        const selected = transaccionList.find((transaccion) => transaccion.value === raw);
        if (selected) return selected.label;

        const localParts = raw.split("|");
        if (localParts.length >= 3 && localParts[1] === "local") {
            return `${localParts[0]} - ${localParts.slice(2).join("|")}`;
        }

        return raw;
    }, [transaccionSeleccionada, transaccionList]);

    const selectedPatrimonios = useMemo(
        () => patrimoniosDestino.filter((patrimonio) => patrimoniosSeleccionados.includes(patrimonio.value)),
        [patrimoniosDestino, patrimoniosSeleccionados]
    );

    const allSelected = patrimoniosDestino.length > 0 && patrimoniosSeleccionados.length === patrimoniosDestino.length;
    const isIndeterminate = patrimoniosSeleccionados.length > 0 && !allSelected;

    const handleSearchPatrimonio = (value: string) => {
        setSearchPatrimonio(value);
    };

    const handleTogglePatrimonio = (patrimonioValue: string) => {
        setPatrimoniosSeleccionados((current) =>
            current.includes(patrimonioValue)
                ? current.filter((value) => value !== patrimonioValue)
                : [...current, patrimonioValue]
        );
    };

    const handleToggleAllPatrimonios = () => {
        setPatrimoniosSeleccionados((current) =>
            current.length === patrimoniosDestino.length
                ? []
                : patrimoniosDestino.map((patrimonio) => patrimonio.value)
        );
    };

    const handleCancel = () => {
        onClose?.();
    };

    const onSubmit = () => {
        if (selectedPatrimonios.length === 0) return;
        confirmationModal.openModal();
    };

    useEffect(() => {
        if (!open) return;

        reset({ patrimonioBusqueda: "" });
        setSearchPatrimonio("");
        setPatrimoniosSeleccionados([]);
        confirmationModal.closeModal();
    }, [open, reset]);

    const handleConfirmReplicar = () => {
        const trx = Number(String(transaccionSeleccionada ?? "").split("|")[0].split("-")[0]);
        const moneda = Number(monedaSeleccionada);

        if (!patrimonioSeleccionado || Number.isNaN(trx) || Number.isNaN(moneda) || selectedPatrimonios.length === 0) {
            toast.warning("Complete los datos requeridos para replicar");
            return;
        }

        replicarTransaccion({
            patrimonioOrigen: patrimonioSeleccionado,
            trx,
            moneda,
            patrimoniosDestino: selectedPatrimonios.map((patrimonio) => patrimonio.value),
        });
    };

    const handleCloseResultado = () => {
        setResultadoReplicacion(null);
        onClose?.();
    };

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        confirmationModal,
        patrimonioOrigen,
        patrimoniosDestino,
        patrimoniosFiltrados,
        selectedPatrimonios,
        patrimoniosSeleccionados,
        allSelected,
        isIndeterminate,
        transaccionLabel,
        searchPatrimonio,
        handleSearchPatrimonio,
        handleTogglePatrimonio,
        handleToggleAllPatrimonios,
        handleCancel,

        isReplicando,
        handleConfirmReplicar,
        resultadoReplicacion,
        handleCloseResultado,
    };
};