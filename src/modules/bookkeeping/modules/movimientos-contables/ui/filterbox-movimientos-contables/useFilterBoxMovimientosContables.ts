import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form"
import { movimientosContablesSchema, MovimientosContablesSchema } from "../../schema/movimientos-contables.schema";
import { ANIO, DIAS, FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT, MES, TRANSACCIONES } from "../../const";
import { useMovimientosContablesParams } from "../../store/useMovimientosContablesParams";
import { usePatrimonios } from "modules/bookkeeping/modules/dinamica-contable/hooks/usePatrimonios";
import { useTransacciones } from "modules/bookkeeping/modules/dinamica-contable/hooks/useTransacciones";
import { useState } from "react";
import { toast } from "react-toastify";
import { useModal } from "@global/hooks/useModal";
import { downloadMovimientosExcel, downloadMovimientosPdf, ejecutarMotorContable } from "../../service/movimientos-contables.service";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useFilterBoxMovimientosContables = () => {

    const { control, handleSubmit, formState: { isValid }, reset, watch } = useForm<MovimientosContablesSchema>({
        resolver: yupResolver(movimientosContablesSchema),
        defaultValues: {
            ...FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT,
        }
    });

    const confirmModal = useModal();
    const [ hasSearched, setHasSearched ] = useState(false);

    const applyFilters = useMovimientosContablesParams((state) => state.applyFilters);
    const resetState = useMovimientosContablesParams((state) => state.resetState);

    const [ isExecutingSync, setIsExecutingSync ] = useState(false);

    const { selectRow } = useRowSelect<IMovimientosContablesItem>();

    const queryClient = useQueryClient();

    const setLoader = useLoaderStore((state) => state.setLoader);

    const onSubmit = (data: MovimientosContablesSchema) => {
        applyFilters(data);
        setHasSearched(true);
    }

    const handleClean = () => {
        const defaultValues = {
            ...FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT,
            patrimonio: "PATRIM000"
        };
        reset(defaultValues);
        resetState();
        setHasSearched(false);
    };

    const {
        patrimonioList, filteredPatrimonio,
        searchPatrimonio, handleSearchPatrimonio,
        isFetchingPatrimonios,
    } = usePatrimonios();

    const patrimonioSeleccionado = watch("patrimonio");
    const anioSeleccionado = watch("anio");
    const mesSeleccionado = watch("mes");

    const canExecuteMotorContable = Boolean(
        patrimonioSeleccionado && anioSeleccionado && mesSeleccionado
    );

    const periodoMotorContable = anioSeleccionado && mesSeleccionado? `${String(mesSeleccionado).padStart(2, "0")}/${anioSeleccionado}`: "";

    const {
        transaccionList, filteredTransacciones,
        searchTransaccion, handleSearchTransaccion,
        isFetchingTransacciones,
    } = useTransacciones(patrimonioSeleccionado);

    const [ openMotorContable, setOpenMotorContable ] = useState(false);
    const [ openRegistrarMovimientoContable, setOpenRegistrarMovimientoContable ] = useState(false);

    const handleOpenMotorContable = () => {
        if (!canExecuteMotorContable) {
            toast.error("Seleccione un patrimonio, año y mes");
            return;
        }
        confirmModal.openModal();
    };

    const handleOpenRegistrarMovimientoContable = () => {
        if (!patrimonioSeleccionado) {
            toast.error("Seleccione un patrimonio");
            return;
        }
        setOpenRegistrarMovimientoContable(true);
    }

    const handleCloseMotorContable = () => {
        setOpenMotorContable(false);
    };

    const handleCloseRegistrarMovimientoContable = () => {
        setOpenRegistrarMovimientoContable(false);
    }

    const handleConfirmarMotorContable = async () => {
        if (!patrimonioSeleccionado || !anioSeleccionado || !mesSeleccionado) return;

        try {
            setIsExecutingSync(true);
            setLoader(true);

            const movimientosSeleccionados = selectRow.map(r => ({
                comprobante: r.comprobante,
                contador: r.contador
            }));

            const response = await ejecutarMotorContable({
                patrimonio: patrimonioSeleccionado,
                ano: Number(anioSeleccionado),
                mes: Number(mesSeleccionado),
                movimientos: movimientosSeleccionados.length > 0 ? movimientosSeleccionados : undefined
            });

            if (response?.data?.registrosInsertados === 0) {
                toast.info(`Sin cambios para ${periodoMotorContable}. SCONF52 ya estaba sincronizado.`);
            } else {
                toast.success(
                    `Periodo ${periodoMotorContable}: ${response.data.registrosInsertados} registro(s) replicados.`
                );
            }

            confirmModal.closeModal();
            queryClient.invalidateQueries({ queryKey: ["get-movimientos-contables"] });

        } catch (error: any) {
            const message = error?.response?.data?.message || error?.message || "Ocurrió un error al ejecutar la sincronización.";
            toast.error(message);
        } finally {
            setIsExecutingSync(false);
            setLoader(false);
        }
    };

    const handleDownloadExcel = async () => {
        if (!patrimonioSeleccionado) return;
        setLoader(true);
        try {
            const response = await downloadMovimientosExcel(patrimonioSeleccionado);
            await downloadFile(response, `movimientos-${patrimonioSeleccionado}.xlsx`);
            toast.success("Excel descargado correctamente");
        } catch {
            toast.error("Error al descargar el Excel");
        } finally {
            setLoader(false);
        }
    };

    const handleDownloadPdf = async () => {
        if (!patrimonioSeleccionado) return;
        setLoader(true);
        try {
            const response = await downloadMovimientosPdf(patrimonioSeleccionado);
            await downloadFile(response, `movimientos-${patrimonioSeleccionado}.pdf`);
            toast.success("PDF descargado correctamente");
        } catch {
            toast.error("Error al descargar el PDF");
        } finally {
            setLoader(false);
        }
    };

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        isValid,

        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        patrimonioSeleccionado,

        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,

        anio: ANIO,
        mes: MES,
        dias: DIAS,
        transacciones: TRANSACCIONES,
        anioSeleccionado,
        mesSeleccionado,
        canExecuteMotorContable,
        periodoMotorContable,

        handleClean,
        hasSearched,

        openMotorContable,
        handleOpenMotorContable,
        handleCloseMotorContable,

        openRegistrarMovimientoContable,
        handleOpenRegistrarMovimientoContable,
        handleCloseRegistrarMovimientoContable,
        confirmModal,
        handleConfirmarMotorContable,
        isExecutingSync,
        handleDownloadExcel,
        handleDownloadPdf
    }

}