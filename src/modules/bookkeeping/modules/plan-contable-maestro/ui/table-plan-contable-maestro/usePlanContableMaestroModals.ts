import { useLoaderStore } from "@global/store/loader/useLoader";
import { useState } from "react";
import { rechazarCuentaMaestra } from "../../service/plan-contable-maestro.service";
import { toast } from "react-toastify";

export const usePlanContableMaestroModals = (
    handleAprobar: (id: number) => Promise<void>,
    handleBloquear: (id: number) => Promise<void>,
    handleMarcarObsoleto: (id: number) => Promise<void>,
    handleRechazarMasivo: (motivo: string) => Promise<void>,
    refreshTable: () => void,
) => {
    
    const [rejectTarget, setRejectTarget] = useState<{ id: number; cuenta: string } | null>(null);
    const [motivoRechazo, setMotivoRechazo] = useState("");
    const [blockTarget, setBlockTarget] = useState<{ id: number; cuenta: string } | null>(null);
    const [obsoleteTarget, setObsoleteTarget] = useState<{ id: number; cuenta: string } | null>(null);
    const [approveTarget, setApproveTarget] = useState<{ id: number; cuenta: string; nomCuenta: string } | null>(null);
    const [massRejectOpen, setMassRejectOpen] = useState(false);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const handleConfirmReject = async () => {
        setLoader(true);
        if (!motivoRechazo.trim()) { 
            setLoader(false); 
            return; 
        }

        if (massRejectOpen) {
            await handleRechazarMasivo(motivoRechazo.trim());
            setMassRejectOpen(false);
            setMotivoRechazo("");
            setLoader(false);
            return;
        }

        if (!rejectTarget) { 
            setLoader(false); 
            return; 
        }

        await rechazarCuentaMaestra(rejectTarget.id, { motivo: motivoRechazo.trim() });
        toast.success("Cuenta maestra rechazada");
        setRejectTarget(null);
        setMotivoRechazo("");
        refreshTable();
        setLoader(false);
    };

    const handleConfirmBlock = async () => {
        if (!blockTarget) return;
        await handleBloquear(blockTarget.id);
        setBlockTarget(null);
    };

    const handleConfirmObsolete = async () => {
        if (!obsoleteTarget) return;
        await handleMarcarObsoleto(obsoleteTarget.id);
        setObsoleteTarget(null);
    };

    const handleConfirmApprove = async () => {
        if (!approveTarget) return;
        await handleAprobar(approveTarget.id);
        setApproveTarget(null);
    };

    return {
        rejectTarget, setRejectTarget,
        motivoRechazo, setMotivoRechazo,
        blockTarget, setBlockTarget,
        obsoleteTarget, setObsoleteTarget,
        approveTarget, setApproveTarget,
        massRejectOpen, setMassRejectOpen,
        handleConfirmReject,
        handleConfirmBlock,
        handleConfirmObsolete,
        handleConfirmApprove,
    };
};