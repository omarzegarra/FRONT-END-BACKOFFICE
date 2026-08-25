import { useState } from "react";
import { usePlanCuentasParams } from "../../store/usePlanCuentasParams";
import { usePlanCuentasQuery } from "../../store/usePlanCuentasQuery";
import { IPlanCuentasItem } from "../../interface/planCuentas.interface";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePlanCuenta, getPlanCuentaDetalle, updatePlanCuentaDescripcion } from "../../service/plan-cuentas.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const usePlanCuentasTable = () => {

    const setUrlParams = usePlanCuentasParams((s) => s.setUrlParams);
    const urlParams = usePlanCuentasParams((s) => s.urlParams);
    const bodyRequest = usePlanCuentasParams((s) => s.bodyRequest);
    const setLoader = useLoaderStore((s) => s.setLoader);
    const queryClient = useQueryClient();

    const [detalleCuenta, setDetalleCuenta] = useState<IPlanCuentasItem | null>(null);
    const [isDetalleOpen, setIsDetalleOpen] = useState(false);
    const [cuentaParaAccion, setCuentaParaAccion] = useState<IPlanCuentasItem | null>(null);
    const [isEliminarOpen, setIsEliminarOpen] = useState(false);
    const [isEditarOpen, setIsEditarOpen] = useState(false);

    const { page, size } = urlParams;

    const { data, isFetching } = usePlanCuentasQuery({ page, size, ...bodyRequest });

    const items = data?.data.items ?? [];
    const pagination = data?.data.pagination;
    const hasFilters = Boolean(bodyRequest.patrimonio);

    const { mutate: consultarDetalle, isPending: isFetchingDetalle } = useMutation({
        mutationKey: ["get-plan-cuenta-detalle"],
        mutationFn: getPlanCuentaDetalle,
        onSuccess: (response) => {
            setDetalleCuenta(response.data);
            setIsDetalleOpen(true);
        }
    });

    const { mutate: eliminarCuenta, isPending: isEliminando } = useMutation({
        mutationFn: () => deletePlanCuenta(
            cuentaParaAccion!.codigoCuenta,
            bodyRequest.patrimonio!
        ),
        onMutate: () => setLoader(true),
        onSuccess: () => {
            toast.success("Cuenta eliminada correctamente");
            setIsEliminarOpen(false);
            setCuentaParaAccion(null);
            queryClient.invalidateQueries({ queryKey: ["get-plan-cuentas"] });
        },
        onError: (error: any) => {
            toast.error(error?.message || "No se puede eliminar la cuenta");
        },
        onSettled: () => setLoader(false),
    });

    const { mutate: editarCuenta, isPending: isEditando } = useMutation({
        mutationFn: (descripcion: string) => updatePlanCuentaDescripcion(
            cuentaParaAccion!.codigoCuenta,
            bodyRequest.patrimonio!,
            descripcion
        ),
        onMutate: () => setLoader(true),
        onSuccess: () => {
            toast.success("Cuenta actualizada correctamente");
            setIsEditarOpen(false);
            setCuentaParaAccion(null);
            queryClient.invalidateQueries({ queryKey: ["get-plan-cuentas"] });
        },
        onError: (error: any) => {
            toast.error(error?.message || "No se pudo actualizar la cuenta");
        },
        onSettled: () => setLoader(false),
    });

    const handleOpenDetalle = (row: IPlanCuentasItem) => {
        if (!bodyRequest.patrimonio) return;
        consultarDetalle({
            patrimonio: bodyRequest.patrimonio,
            rubro: row.rubro, cuenta: row.cuenta, scta: row.scta,
            auxl: row.auxl, subau1: row.subau1, subaux: row.subaux
        });
    };
    const handleCloseDetalle = () => { setIsDetalleOpen(false); setDetalleCuenta(null); };

    const handleOpenEliminar = (row: IPlanCuentasItem) => { setCuentaParaAccion(row); setIsEliminarOpen(true); };
    const handleCloseEliminar = () => { setIsEliminarOpen(false); setCuentaParaAccion(null); };

    const handleOpenEditar = (row: IPlanCuentasItem) => { setCuentaParaAccion(row); setIsEditarOpen(true); };
    const handleCloseEditar = () => { setIsEditarOpen(false); setCuentaParaAccion(null); };

    const commonReturn = {
        searchTerm: bodyRequest.cuenta ?? "",
        detalleCuenta, isDetalleOpen, isFetchingDetalle,
        handleOpenDetalle, handleCloseDetalle,
        cuentaParaAccion, isEliminarOpen, isEditarOpen,
        isEliminando, isEditando, eliminarCuenta, editarCuenta,
        handleOpenEliminar, handleCloseEliminar,
        handleOpenEditar, handleCloseEditar,
        ...urlParams, setUrlParams,
    };

    if (!hasFilters) {
        return { ...commonReturn, dataTable: [], isFetchingDataTable: false, totalElements: 0, totalPages: 0 };
    }

    return {
        ...commonReturn,
        dataTable: items,
        isFetchingDataTable: isFetching,
        totalElements: pagination?.totalItems ?? 0,
        totalPages: pagination?.totalPages ?? 0,
    };
};