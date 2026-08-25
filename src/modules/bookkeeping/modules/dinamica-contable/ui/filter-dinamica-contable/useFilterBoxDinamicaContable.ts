import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form";
import { dinamicaContableSchema, DinamicaContableSchema } from "../../schema/dinamica-contable.schema";
import { FILTERS_DINAMICA_CONTABLE_DEFAULT } from "../../const";
import { useModal } from "@global/hooks/useModal";
import { useEffect, useState } from "react";
import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { usePatrimonios } from "../../hooks/usePatrimonios";
import { useTransacciones } from "../../hooks/useTransacciones";
import { useMonedas } from "../../hooks/useMonedas";
import { useDinamicaContableQuery } from "../../store/useDinamicaContableQuery";
import { useMutation } from "@tanstack/react-query";
import { downloadTransaccionesExcel, downloadTransaccionesPdf, guardarDinamicaContableConfiguracion, validarDinamicaContableConfiguracion } from "../../service/dinamica-contable.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const getSumaRestaValue = (value?: string | number) => {
    const normalized = String(value?? "").trim().toUpperCase();
    if (normalized === "SUMA" || normalized === "S" || normalized === "1") {
        return "1";
    }
    if (normalized === "RESTA" || normalized === "R" || normalized === "2" || normalized === "0") {
        return "2";
    }

    return normalized;
};

export const getSumaRestaLabel = (value?: string | number) => {
    return getSumaRestaValue(value) === "1"? "SUMA": "RESTA";
}

const getSumaRestaBackendValue = (value?: string | number) => {
    return getSumaRestaValue(value) === "1"? "S": "R";
}

const getTrxValue = (value?: string) => {
    const raw = String(value ?? "").trim();
    const pipeValue = raw.split("|")[0];
    const hyphenValue = pipeValue.split("-")[0];

    return Number(hyphenValue.trim());
};

const buildReglaKey = (regla: any, index: number) => [
    regla.cuenta,
    regla.tipo,
    regla.sumaResta,
    regla.banco,
    regla.parametro,
    regla.cuentaBancaria,
    index,
].join("|");

// export const useFilterBoxDinamicaContable = () => {
//     const { control, handleSubmit, formState: { isValid }, reset, watch, setValue } = useForm<DinamicaContableSchema>({
//         resolver: yupResolver(dinamicaContableSchema),
//         defaultValues: { ...FILTERS_DINAMICA_CONTABLE_DEFAULT },
//     });

//     const nuevaTransaccionModal = useModal();
//     const replicarTransaccionModal = useModal();
//     const verTodoModal = useModal();
//     const applyFilters = useDinamicaContableParams((state) => state.applyFilters);
//     const resetState = useDinamicaContableParams((state) => state.resetState);
//     const bodyRequest = useDinamicaContableParams((state) => state.bodyRequest);
//     const isConfigurationValid = useDinamicaContableParams((state) => state.isConfigurationValid);
//     const setConfigurationValid = useDinamicaContableParams((state) => state.setConfigurationValid);
//     const removedReglaKeys = useDinamicaContableParams((state) => state.removedReglaKeys);
//     const setBodyRequest = useDinamicaContableParams((state) => state.setBodyRequest);

//     const patrimonioSeleccionado = watch("patrimonio");

//     const transaccionSeleccionada = watch("transacciones");

//     const monedaSeleccionada = watch("moneda");

//     const {
//         patrimonioList, filteredPatrimonio,
//         searchPatrimonio, handleSearchPatrimonio,
//         isFetchingPatrimonios,
//     } = usePatrimonios();

//     const {
//         transaccionList, filteredTransacciones,
//         searchTransaccion, handleSearchTransaccion,
//         isFetchingTransacciones,
//     } = useTransacciones(patrimonioSeleccionado);

//     const {
//         monedasList
//     } = useMonedas();

//     const hasSearch = Boolean(bodyRequest.patrimonio && bodyRequest.transacciones && bodyRequest.moneda);
//     const { data: configuracionData, isFetching: isFetchingConfiguracion } = useDinamicaContableQuery(bodyRequest);

//     const localReglas = useDinamicaContableParams((state) => state.localReglas);

//     const localReglasFiltradas = localReglas.filter((regla) =>
//         String(regla.patrimonio ?? "") === String(bodyRequest.patrimonio ?? "") &&
//         String(regla.transacciones ?? "") === String(bodyRequest.transacciones ?? "") &&
//         String(regla.moneda ?? "") === String(bodyRequest.moneda ?? "")
//     );

//     const reglas = [ ...(configuracionData?.data.reglas?? []), ...localReglasFiltradas ].map((regla, index) => ({
//         ...regla,
//         rowKey: buildReglaKey(regla, index),
//         sumaResta: getSumaRestaLabel(regla.sumaResta),
//     }))
//     .filter((regla) => !removedReglaKeys.includes(regla.rowKey));

//     const { mutate: validarCuadre, isPending: isValidateCuadre } = useMutation({
//         mutationKey: ["validar-dinamica-contable-configuracion"],
//         mutationFn: validarDinamicaContableConfiguracion,
//         onSuccess: (data) => {
//             setConfigurationValid(true);
//             toast.success(data.data || "Cuadre correcto");
//         },
//         onError: (error: any) => {
//             setConfigurationValid(false);
//             toast.error(error?.data || "El cuadre no es correcto");
//         }
//     });

//     const { mutate: guardarConfiguracion, isPending: isGuardadoConfiguracion } = useMutation({
//         mutationKey: ["guardar-dinamica-contable-configuracion"],
//         mutationFn: guardarDinamicaContableConfiguracion,
//         onSuccess: (data) => {
//             toast.success(data.data || "Configuración guardada");
//             setConfigurationValid(false);
//         },
//         onError: (error: any) => {
//             toast.error(error?.data || "Error al guardar configuración");
//         },
//     });

//     const handleValidarCuadre = () => {
//         console.log("REGLA =>> ", reglas);
//         if (reglas.length === 0) {
//             toast.warning("No hay reglas para validar");
//             return;
//         }

//         validarCuadre({
//             reglas: reglas.map((regla) => ({
//                 cuenta: normalizarCuenta(regla.cuenta),
//                 tipo: regla.tipo,
//                 sumaResta: getSumaRestaBackendValue(regla.sumaResta),
//                 banco: regla.banco,
//                 parametro: regla.parametro,
//                 cuentaBancaria: String(regla.cuentaBancaria?? ""),
//                 nombreBanco: String(regla.nombreBanco?? "")
//             })),
//         });
//     };

//     const getLocalTransaccionDescripcion = (value?: string) => {
//         const raw = String(value ?? "").trim();
//         const parts = raw.split("|");

//         if (parts.length >= 3 && parts[1] === "local") {
//             return parts.slice(2).join("|").trim();
//         }

//         return "";
//     };

//     const handleGuardarConfiguracion = () => {
//         const transaccionSeleccionada = transaccionList.find((item: any) => item.value === bodyRequest.transacciones);

//         guardarConfiguracion({
//             patrimonio: bodyRequest.patrimonio?? "",
//             trx: getTrxValue(bodyRequest.transacciones),
//             descripcion: transaccionSeleccionada?.descripcion ?? getLocalTransaccionDescripcion(bodyRequest.transacciones) ?? configuracionData?.data.descripcion ?? "",
//             moneda: Number(bodyRequest.moneda?? 0),
//             reglas: reglas.map((regla) => ({
//                 cuenta: normalizarCuenta(regla.cuenta),
//                 tipo: regla.tipo,
//                 sumaResta: getSumaRestaBackendValue(regla.sumaResta),
//                 banco: regla.banco,
//                 parametro: regla.parametro,
//                 cuentaBancaria: String(regla.cuentaBancaria?? ""),
//                 nombreBanco: String(regla.nombreBanco?? "")
//             })),
//         });
//     };

//     const debeCount = reglas.filter((regla) => {
//         const tipo = String(regla.tipo).trim().toUpperCase();
//         return tipo === "D" || tipo === "DEBE";
//     }).length;

//     const haberCount = reglas.filter((regla) => {
//         const tipo = String(regla.tipo).trim().toUpperCase();
//         return tipo === "H" || tipo === "HABER";
//     }).length;

//     const balanceSummary = {
//         show: hasSearch && !isFetchingConfiguracion,
//         isBalanced: reglas.length > 0 && debeCount === haberCount,
//         debeCount,
//         haberCount,
//         totalRules: reglas.length,
//     };

//     useEffect(() => {
//         setValue("transacciones", "");
//     }, [patrimonioSeleccionado, setValue]);

//     const onSubmit = (data: DinamicaContableSchema) => applyFilters(data);

//     const handleClean = () => {
//         reset({ ...FILTERS_DINAMICA_CONTABLE_DEFAULT });
//         resetState();
//         handleSearchPatrimonio('');
//     };

//     const handleSelectTransaccionFromModal = (transaccion: string) => {
//         setValue("transacciones", transaccion);

//         if (!patrimonioSeleccionado || !monedaSeleccionada || !transaccion) return;

//         setBodyRequest({
//             patrimonio: patrimonioSeleccionado,
//             transacciones: transaccion,
//             moneda: monedaSeleccionada
//         });
//     };

//     const normalizarCuenta = (value?: string | number) => {
//         return String(value ?? "").replace(/\D/g, "");
//     }

//     return {
//         handleSubmit: handleSubmit(onSubmit),
//         control, isValid, handleClean, nuevaTransaccionModal,

//         replicarTransaccionModal,
//         // Monedas
//         moneda: monedasList, monedaSeleccionada,
//         // Patrimonios
//         patrimonioList, filteredPatrimonio, patrimonioSeleccionado,
//         searchPatrimonio, handleSearchPatrimonio, isFetchingPatrimonios,
//         // Transacciones
//         transaccionList, filteredTransacciones, transaccionSeleccionada,
//         searchTransaccion, handleSearchTransaccion, isFetchingTransacciones,
//         balanceSummary,
//         handleValidarCuadre,
//         isValidateCuadre,
//         canSaveConfiguration: isConfigurationValid,
//         handleGuardarConfiguracion,
//         isGuardadoConfiguracion,

//         handleSelectTransaccionFromModal,
//         hasSearch,

//         verTodoModal
//     };
// };

export const useFilterBoxDinamicaContable = () => {
    const { control, handleSubmit, reset, watch } = useForm<DinamicaContableSchema>({
        resolver: yupResolver(dinamicaContableSchema),
        defaultValues: { ...FILTERS_DINAMICA_CONTABLE_DEFAULT },
    });

    const verTodoModal = useModal();
    const agregarTransaccionModal = useModal();

    const setLoader = useLoaderStore((state) => state.setLoader);

    const applyFilters = useDinamicaContableParams((state) => state.applyFilters);
    const resetState = useDinamicaContableParams((state) => state.resetState);
    const bodyRequest = useDinamicaContableParams((state) => state.bodyRequest);

    const patrimonioSeleccionado = watch("patrimonio");
    const monedaSeleccionada = watch("moneda");
    const transaccionSeleccionada = watch("transacciones");
    // const [transaccionQuery, setTransaccionQuery] = useState("");
    // const setBusquedaTransaccion = useDinamicaContableParams(s => s.setBusquedaTransaccion);

    const transaccionQuery = watch("transacciones") ?? "";
    const setBusquedaTransaccion = useDinamicaContableParams(s => s.setBusquedaTransaccion);

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
    } = usePatrimonios();

    const { monedasList } = useMonedas();

    // Debounce 300ms
    useEffect(() => {
        const timer = setTimeout(() => {
            setBusquedaTransaccion(transaccionQuery);
        }, 300);
        return () => clearTimeout(timer);
    }, [transaccionQuery]);

    const {
        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,
    } = useTransacciones(patrimonioSeleccionado);

    const hasSearch = Boolean(bodyRequest.patrimonio);

    const onSubmit = (data: DinamicaContableSchema) => applyFilters(data);

    const handleClean = () => {
        reset({ ...FILTERS_DINAMICA_CONTABLE_DEFAULT });
        resetState();
        handleSearchPatrimonio('');
        // setTransaccionQuery("");
    };

    const handleDownloadExcel = async () => {
        if (!patrimonioSeleccionado) return;
        setLoader(true);
        try {
            const response = await downloadTransaccionesExcel(patrimonioSeleccionado);
            await downloadFile(response, `transacciones-${patrimonioSeleccionado}.xlsx`);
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
        const response = await downloadTransaccionesPdf(patrimonioSeleccionado);
        await downloadFile(response, `transacciones-${patrimonioSeleccionado}.pdf`);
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
        handleClean,
        verTodoModal,
        agregarTransaccionModal,
        moneda: monedasList,
        monedaSeleccionada,
        patrimonioList,
        filteredPatrimonio,
        patrimonioSeleccionado,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        hasSearch,

        transaccionList,
        filteredTransacciones,
        transaccionSeleccionada,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,
        transaccionQuery, 
        // setTransaccionQuery
        handleDownloadExcel,
        handleDownloadPdf
    };
};