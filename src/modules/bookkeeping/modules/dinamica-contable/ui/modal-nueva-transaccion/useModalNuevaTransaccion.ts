import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { transaccionContableSchema, TransaccionContableSchema } from "../../schema/transaccion-contable.schema";
import { NUEVA_TRANSACCION_DEFAULT } from "../../const";
import { useBancos } from "../../hooks/useBancos";
import { useCuentasContables } from "../../hooks/useCuentasContables";
import { useParametrosContables } from "../../hooks/useParametrosContables";
import { GetCuentasContablesParams } from "modules/bookkeeping/modules/plan-cuentas/interface/planCuentas.interface";
import { useEffect, useMemo, useState } from "react";
import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { toast } from "react-toastify";
import { useTransacciones } from "../../hooks/useTransacciones";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { guardarDinamicaContableConfiguracion, validarDinamicaContableConfiguracion } from "../../service/dinamica-contable.service";

// export const useModalNuevaTransaccion = (
//     onClose?: () => void, 
//     open?: boolean, 
//     assetToEdit?: any, 
//     transaccionSeleccionada?: string, 
//     onSelectTransaccion?: (transaccion: string) => void, 
//     patrimonioSeleccionadoFiltro?: string,
//     monedaSeleccionada?: string
// ) => {


//     const { control, handleSubmit, formState: { isValid }, watch, setValue, reset } = useForm<TransaccionContableSchema>({
//         resolver: yupResolver(transaccionContableSchema),
//         defaultValues: {
//             ...NUEVA_TRANSACCION_DEFAULT
//         }
//     });

//     const patrimonioSeleccionado = patrimonioSeleccionadoFiltro ?? "";
//     const paramsCuentasContables: GetCuentasContablesParams = useMemo(() => ({
//         patrimonio: patrimonioSeleccionado,
//         q: "",
//         page: "0",
//         size: "100",
//     }), [patrimonioSeleccionado]);

//     const addLocalRegla = useDinamicaContableParams((s) => s.addLocalRegla);

//     const addLocalTransaccion = useDinamicaContableParams((s) => s.addLocalTransaccion);

//     const {
//         transaccionList,
//         filteredTransacciones,
//         searchTransaccion,
//         handleSearchTransaccion,
//         isFetchingTransacciones,
//     } = useTransacciones(patrimonioSeleccionado);

//     const {
//         bancoList,
//         filteredBanco,
//         searchBanco,
//         handleSearchBanco,
//         isFetchingBancos
//     } = useBancos(patrimonioSeleccionado);

//     const {
//         cuentaContableList,
//         filteredCuentaContable,
//         searchCuentaContable,
//         handleSearchCuentaContable,
//         isFetchingCuentasContables
//     } = useCuentasContables(paramsCuentasContables);

//     const {
//         parametrosList,
//         isFetchingParametros
//     } = useParametrosContables(patrimonioSeleccionado);

//     const tipoCuenta = [
//         { label: "DEBE", value: "D" },
//         { label: "HABER", value: "H" }
//     ];

//     const sumaResta = [
//         { label: "RESTA", value: "0" },
//         { label: "SUMA", value: "1" }
//     ];

//     const tipoCuentaValue = watch('tipoCuenta');

//     useEffect(() => {
//         if (tipoCuentaValue === 'D') {
//             setValue('acumuladorMovimiento', '0'); // RESTA
//         } else if (tipoCuentaValue === 'H') {
//             setValue('acumuladorMovimiento', '1'); // SUMA
//         }
//     }, [tipoCuentaValue]);

//     useEffect(() => {
//         if (!open) return;

//         reset({
//             ...NUEVA_TRANSACCION_DEFAULT,
//             transaccion: transaccionSeleccionada ?? "",
//         });
//     }, [open, transaccionSeleccionada, reset]);

//     const parseTransaccion = (value?: string) => {
//         const raw = String(value ?? "").trim();
//         const selected = transaccionList.find((item) => item.value === raw);

//         if (selected) {
//             return {
//                 label: selected.label,
//                 value: selected.value,
//                 trx: Number(selected.trx),
//                 descripcion: selected.descripcion
//             };
//         }

//         const option = buildTransaccionLocalOption(raw);

//         if (!option) {
//             return {
//                 label: "",
//                 value: "",
//                 trx: NaN,
//                 descripcion: "",
//             };
//         }

//         return {
//             ...option,
//             value: `${option.trx}|local|${option.descripcion}`,
//         };
//     };

//     const onSubmit = (data: TransaccionContableSchema) => {
//         const transaccion = parseTransaccion(data.transaccion);

//         if (!transaccion.value || Number.isNaN(transaccion.trx)) {
//             toast.warning("Ingrese una transaccion con código numérico. Ejemplo: 999 - NUEVA TRANSACCION");
//             return;
//         }

//         const existeTransaccion = transaccionList.some((item) => item.value === transaccion.value);
//         if (!existeTransaccion) {
//             addLocalTransaccion({
//                 label: transaccion.label,
//                 value: transaccion.value,
//                 trx: transaccion.trx,
//                 descripcion: transaccion.descripcion,
//                 patrimonio: patrimonioSeleccionado
//             });
//         }

//         const debeData = (data as any).debe ?? [];
//         const haberData = (data as any).haber ?? [];

//         const procesarFila = (row: any, tipo: 'D' | 'H') => {
//             const bancoSeleccionado = bancoList.find((item) => item.value === row.banco);

//             addLocalRegla({
//                 patrimonio: patrimonioSeleccionado,
//                 transacciones: transaccion.value,
//                 moneda: monedaSeleccionada ?? "",
//                 cuenta: (row.cuenta ?? "").replace(/\./g, ""),
//                 tipo,
//                 sumaResta: tipo === 'D' ? "RESTA" : "SUMA",
//                 banco: Number(bancoSeleccionado?.codigo),
//                 nombreBanco: bancoSeleccionado?.nombreBanco ?? "-",
//                 parametro: Number(bancoSeleccionado?.parametro),
//                 cuentaBancaria: bancoSeleccionado?.cuentaBancaria ?? "-"
//             });
//         };

//         debeData.forEach((row: any) => procesarFila(row, 'D'));
//         haberData.forEach((row: any) => procesarFila(row, 'H'));

//         onSelectTransaccion?.(transaccion.value);
//         toast.success("Transacción agregada");
//         reset({ ...NUEVA_TRANSACCION_DEFAULT });
//         setDebeCount(1);
//         setHaberCount(1);
//         onClose?.();
//     };

//     const buildTransaccionLocalOption = (value?: string) => {
//         const raw = String(value ?? "").trim();
//         const [trxRaw, ...descripcionParts] = raw.split("-");
//         const trx = Number(trxRaw.trim());
//         const descripcion = descripcionParts.join("-").trim();

//         if (!raw || Number.isNaN(trx) || !descripcion) {
//             return undefined;
//         }

//         return {
//             label: `${trx} - ${descripcion}`,
//             value: raw,
//             trx,
//             descripcion
//         };
//     };

//     const [debeCount, setDebeCount] = useState(1);
//     const [haberCount, setHaberCount] = useState(1);

//     const handleAddRow = (tipo: 'debe' | 'haber') => {
//         if (tipo === 'debe') setDebeCount(prev => prev + 1);
//         else setHaberCount(prev => prev + 1);
//     };

//     const handleRemoveRow = (tipo: 'debe' | 'haber', index: number) => {
//         if (tipo === 'debe') {
//             if (debeCount <= 1) return;
//             setDebeCount(prev => prev - 1);
//         } else {
//             if (haberCount <= 1) return;
//             setHaberCount(prev => prev - 1);
//         }
//     };

//     const debeRows = Array.from({ length: debeCount }, (_, i) => i);
//     const haberRows = Array.from({ length: haberCount }, (_, i) => i);

//     return {
//         handleSubmit: handleSubmit(onSubmit),
//         control,
        
//         bancoList,
//         searchBanco,
//         filteredBanco,
//         handleSearchBanco,
//         isFetchingBancos,

//         searchCuentaContable,
//         filteredCuentaContable,
//         cuentaContableList,
//         handleSearchCuentaContable,
//         isFetchingCuentasContables,

//         tipoCuenta,
//         sumaResta,
//         parametrosList,

//         transaccionList,
//         filteredTransacciones,
//         searchTransaccion,
//         handleSearchTransaccion,
//         isFetchingTransacciones,
//         buildTransaccionLocalOption,

//         debeRows,
//         haberRows,
//         handleAddRow,
//         handleRemoveRow,

//     }

// }

export const useModalNuevaTransaccion = (
    onClose?: () => void,
    open?: boolean,
    assetToEdit?: any,
    transaccionSeleccionada?: string,
    onSelectTransaccion?: (transaccion: string) => void,
    patrimonioSeleccionadoFiltro?: string,
    monedaSeleccionada?: string,
    mode?: 'row',
    transaccionActiva?: IDinamicaTransaccionItem | null,
) => {
    const { control, handleSubmit, watch, setValue, reset } = useForm<TransaccionContableSchema>({
        resolver: yupResolver(transaccionContableSchema),
        defaultValues: { ...NUEVA_TRANSACCION_DEFAULT }
    });

    const patrimonioSeleccionado = patrimonioSeleccionadoFiltro ?? "";
    const bodyRequest = useDinamicaContableParams((s) => s.bodyRequest);
    const monedaRequest = Number(bodyRequest.moneda || monedaSeleccionada || "0");

    const paramsCuentasContables: GetCuentasContablesParams = useMemo(() => ({
        patrimonio: patrimonioSeleccionado,
        q: "",
        page: "0",
        size: "100",
    }), [patrimonioSeleccionado]);

    const addLocalRegla = useDinamicaContableParams((s) => s.addLocalRegla);
    const addLocalTransaccion = useDinamicaContableParams((s) => s.addLocalTransaccion);

    const {
        transaccionList, filteredTransacciones,
        searchTransaccion, handleSearchTransaccion, isFetchingTransacciones,
    } = useTransacciones(patrimonioSeleccionado);

    const { bancoList } = useBancos(patrimonioSeleccionado);

    const {
        cuentaContableList, filteredCuentaContable,
        searchCuentaContable, handleSearchCuentaContable, isFetchingCuentasContables,
    } = useCuentasContables(paramsCuentasContables);

    const { parametrosList } = useParametrosContables(patrimonioSeleccionado);

    const queryClient = useQueryClient();

    const tipoCuenta = [
        { label: "DEBE", value: "D" },
        { label: "HABER", value: "H" }
    ];

    const sumaResta = [
        { label: "RESTA", value: "0" },
        { label: "SUMA", value: "1" }
    ];

    const tipoCuentaValue = watch('tipoCuenta');

    useEffect(() => {
        if (tipoCuentaValue === 'D') setValue('acumuladorMovimiento', '0');
        else if (tipoCuentaValue === 'H') setValue('acumuladorMovimiento', '1');
    }, [tipoCuentaValue]);

    useEffect(() => {
        if (!open) return;
        reset({
            ...NUEVA_TRANSACCION_DEFAULT,
            transaccion: transaccionSeleccionada ?? "",
        });
    }, [open, transaccionSeleccionada, reset]);

    const [debeCount, setDebeCount] = useState(1);
    const [haberCount, setHaberCount] = useState(1);

    const buildTransaccionLocalOption = (value?: string) => {
        const raw = String(value ?? "").trim();
        const [trxRaw, ...descripcionParts] = raw.split("-");
        const trx = Number(trxRaw.trim());
        const descripcion = descripcionParts.join("-").trim();
        if (!raw || Number.isNaN(trx) || !descripcion) return undefined;
        return { label: `${trx} - ${descripcion}`, value: raw, trx, descripcion };
    };

    const parseTransaccion = (value?: string) => {
        const raw = String(value ?? "").trim();
        const selected = transaccionList.find((item) => item.value === raw);
        if (selected) {
            return {
                label: selected.label,
                value: selected.value,
                trx: Number(selected.trx),
                descripcion: selected.descripcion
            };
        }
        const option = buildTransaccionLocalOption(raw);
        if (!option) return { label: "", value: "", trx: NaN, descripcion: "" };
        return { ...option, value: `${option.trx}|local|${option.descripcion}` };
    };

    const { mutate: validarCuadre, isPending: isValidating } = useMutation({
        mutationKey: ["validar-cuadre-row"],
        mutationFn: validarDinamicaContableConfiguracion,
        onError: (error: any) => toast.error(error?.message || "El cuadre no es correcto"),
    });

    const { mutate: guardarConfig, isPending: isSaving } = useMutation({
        mutationKey: ["guardar-config-row"],
        mutationFn: guardarDinamicaContableConfiguracion,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["get-dinamica-contable-configuracion"] });
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
            toast.success("Configuración guardada correctamente");
            reset({ ...NUEVA_TRANSACCION_DEFAULT });
            setDebeCount(1);
            setHaberCount(1);
            onClose?.();
        },
        onError: (error: any) => toast.error(error?.data || "Error al guardar configuración"),
    });

    const onSubmit = (data: TransaccionContableSchema) => {
        const debeData = (data as any).debe ?? [];
        const haberData = (data as any).haber ?? [];

        const procesarFila = (row: any, tipo: 'D' | 'H') => {
            const bancoSeleccionado = bancoList.find((item) => item.value === row.banco);
            return {
                cuenta: (row.cuenta ?? "").replace(/\D/g, ""),
                tipo,
                sumaResta: tipo === 'D' ? "R" : "S",
                banco: Number(bancoSeleccionado?.codigo ?? 0),
                nombreBanco: bancoSeleccionado?.nombreBanco ?? "-",
                parametro: Number(bancoSeleccionado?.parametro ?? 0),
                cuentaBancaria: bancoSeleccionado?.cuentaBancaria ?? "-",
            };
        };

        const nuevasReglas = [
            ...debeData.map((row: any) => procesarFila(row, 'D')),
            ...haberData.map((row: any) => procesarFila(row, 'H')),
        ];

        if (mode === 'row' && transaccionActiva) {
            validarCuadre(
                {
                    patrimonio: patrimonioSeleccionado,
                    trx: transaccionActiva.trx,
                    descripcion: transaccionActiva.descripcion,
                    moneda: monedaRequest,
                    reglas: nuevasReglas,
                },
                {
                    onSuccess: () => {
                        guardarConfig({
                            patrimonio: patrimonioSeleccionado,
                            trx: transaccionActiva.trx,
                            descripcion: transaccionActiva.descripcion,
                            moneda: monedaRequest,
                            reglas: nuevasReglas,
                        });
                    }
                }
            );
            return;
        }

        const transaccion = parseTransaccion(data.transaccion);
        if (!transaccion.value || Number.isNaN(transaccion.trx)) {
            toast.warning("Ingrese una transaccion con código numérico. Ejemplo: 999 - NUEVA TRANSACCION");
            return;
        }

        const existeTransaccion = transaccionList.some((item) => item.value === transaccion.value);
        if (!existeTransaccion) {
            addLocalTransaccion({
                label: transaccion.label,
                value: transaccion.value,
                trx: transaccion.trx,
                descripcion: transaccion.descripcion,
                patrimonio: patrimonioSeleccionado
            });
        }

        nuevasReglas.forEach((regla) => {
            addLocalRegla({
                ...regla,
                patrimonio: patrimonioSeleccionado,
                transacciones: transaccion.value,
                moneda: monedaSeleccionada ?? "",
            });
        });

        onSelectTransaccion?.(transaccion.value);
        toast.success("Transacción agregada");
        reset({ ...NUEVA_TRANSACCION_DEFAULT });
        setDebeCount(1);
        setHaberCount(1);
        onClose?.();
    };

    const handleAddRow = (tipo: 'debe' | 'haber') => {
        if (tipo === 'debe') setDebeCount(prev => prev + 1);
        else setHaberCount(prev => prev + 1);
    };

    const handleRemoveRow = (tipo: 'debe' | 'haber') => {
        if (tipo === 'debe') { if (debeCount > 1) setDebeCount(prev => prev - 1); }
        else { if (haberCount > 1) setHaberCount(prev => prev - 1); }
    };

    const debeRows = Array.from({ length: debeCount }, (_, i) => i);
    const haberRows = Array.from({ length: haberCount }, (_, i) => i);

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        transaccionList, filteredTransacciones,
        searchTransaccion, handleSearchTransaccion, isFetchingTransacciones,
        buildTransaccionLocalOption,
        debeRows, haberRows,
        handleAddRow, handleRemoveRow,
        isSubmitting: isValidating || isSaving,
    };
};