import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useWatch } from "react-hook-form";
import { planContableMaestroSchema, PlanContableMaestroSchema } from "../../schema/plan-contable-maestro.schema";
import { ESTADO_CUENTA, FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT, TIPO_CUENTA } from "../../const";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { usePlanContableMaestroParams } from "../../store/usePlanContableMaestroParams";
import { useModal } from "@global/hooks/useModal";
import { useEffect, useState } from "react";
import { useSincronizacion } from "../sincronizacion/useSincronizacion";
import { usePatrimonios } from "modules/bookkeeping/modules/dinamica-contable/hooks/usePatrimonios";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { ICuentaMaestraItem } from "../../interface/plan-contable-maestro.interface";
import { useSelectedCuentasStore } from "../../store/useSelectedCuentasStore";
import { useRowSelectStore } from "../../store/useRowSelectStore";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadCuentasMaestrasExcel, downloadCuentasMaestrasPdf } from "../../service/plan-contable-maestro.service";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useFilterBoxPlanContableMaestro = () => {

    const { control, handleSubmit, reset, getValues } = useForm<PlanContableMaestroSchema>({
        resolver: yupResolver(planContableMaestroSchema),
        defaultValues: FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT
    });

    const setBodyRequest = usePlanContableMaestroParams((state) => state.setBodyRequest);
    const setUrlParams   = usePlanContableMaestroParams((s) => s.setUrlParams);
    const resetState = usePlanContableMaestroParams((s) => s.resetState);

    const queryClient = useQueryClient();

    const nuevaCuentaModalMethods = useModal();

    const replicacionMethods = useModal();

    const cargaMasivaModal = useModal();

    const amarresMethods = useModal();

    const setLoader = useLoaderStore((state) => state.setLoader);

    const [ hasSearched, setHasSearched ] = useState(false);

    const [ cuentaValue, tipoCuentaValue, estadoCuentaValue ] = useWatch({
        control,
        name: [ 'cuenta', 'tipoCuenta', 'estadoCuenta' ]
    });

    const triggerReset = useRowSelectStore((s) => s.triggerReset);

    useEffect(() => {
        if (cuentaValue !== undefined) {
            const currentValues = getValues();
            setBodyRequest({
                ...currentValues,
                cuenta: cuentaValue
            });
            setUrlParams({ page: 1 });
        }
    }, [ cuentaValue ]);

    const onSubmit = (data: PlanContableMaestroSchema) => {
        setLoader(true);

        setBodyRequest({
            ...data,
            estadoCuenta: data.estadoCuenta,
        });

        setUrlParams({ page: 1, size: 5 });
        setHasSearched(true);
        setLoader(false);
    };

    const handleClean = () => {
        reset();
        resetState();
        triggerReset();
        setHasSearched(false);
    };

    const sincronizacionMethods = useSincronizacion();

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
    } = usePatrimonios();

    const alineamientoMethods = useModal();

    const canSearch = !!(
        (cuentaValue && cuentaValue.trim() !== '') ||
        (tipoCuentaValue && tipoCuentaValue !== '') ||
        (estadoCuentaValue && estadoCuentaValue !== '')
    );

    useEffect(() => {
        if (cuentaValue !== undefined) {
            const currentValues = getValues();
            setBodyRequest({ ...currentValues, cuenta: cuentaValue });
            setUrlParams({ page: 1 });
        }
    }, [ cuentaValue ]);

    const refreshTable = () => {
        queryClient.invalidateQueries({
            queryKey: ["get-cuentas-maestras"]
        });
    };


    const { selectRow } = useRowSelect<ICuentaMaestraItem>();
    
    const handleOpenAlineamiento = () => {
        if (selectRow.length !== 1) {
            toast.error("Seleccione una cuenta aprobada");
            return;
        }

        const cuentaSeleccionada = selectRow[0];

        if (cuentaSeleccionada.estado !== "A") {
            toast.error("La cuenta seleccionada debe estar aprobada");
            return;
        }

        alineamientoMethods.openModal();
    };
    
    const handleOpenReplicacion = () => {
        const cuentasAprobadas = selectRow.filter((row) => row.estado === "A");

        if (cuentasAprobadas.length === 0) {
            toast.error("Seleccione al menos una cuenta aprobada");
            return;
        }

        replicacionMethods.openModal();
    };
    
    const cuentasSeleccionadas = useSelectedCuentasStore(
        (s) => s.cuentasSeleccionadas
    );
    
    const cuentasAprobadas = cuentasSeleccionadas.filter(
        (c) => c.estado === "A"
    );

    const bodyRequest = usePlanContableMaestroParams((s) => s.bodyRequest);

    const handleDownloadExcel = async () => {
    setLoader(true);
    try {
        const params = {
        cuenta: bodyRequest.cuenta || undefined,
        tipoCuenta: bodyRequest.tipoCuenta || undefined,
        estado: bodyRequest.estadoCuenta || undefined,
        };
        const response = await downloadCuentasMaestrasExcel(params);
        await downloadFile(response, "plan-contable-maestro.xlsx");
        toast.success("Excel descargado correctamente");
    } catch {
        toast.error("Error al descargar el Excel");
    } finally {
        setLoader(false);
    }
    };

    const handleDownloadPdf = async () => {
    setLoader(true);
    try {
        const params = {
        cuenta: bodyRequest.cuenta || undefined,
        tipoCuenta: bodyRequest.tipoCuenta || undefined,
        estado: bodyRequest.estadoCuenta || undefined,
        };
        const response = await downloadCuentasMaestrasPdf(params);
        await downloadFile(response, "plan-contable-maestro.pdf");
        toast.success("PDF descargado correctamente");
    } catch {
        toast.error("Error al descargar el PDF");
    } finally {
        setLoader(false);
    }
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleClean,
        tipoCuentaOptions: TIPO_CUENTA,
        estadoOptions: ESTADO_CUENTA,
        nuevaCuentaModalMethods,
        sincronizacionMethods,

        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonio: isFetchingPatrimonios,
        alineamientoMethods,

        replicacionMethods,
        cargaMasivaModal,

        canSearch,
        hasSearched,

        selectRow,
        handleOpenAlineamiento,
        cuentasAprobadas,
        handleOpenReplicacion,
        refreshTable,

        amarresMethods,

        handleDownloadExcel,
        handleDownloadPdf
    }

};