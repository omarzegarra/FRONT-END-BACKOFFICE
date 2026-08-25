import { useForm } from "react-hook-form";
import { transaccionNuevaSchema, TransaccionNuevaSchema } from "../../schema/transaccion-nueva.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useBancos } from "../../hooks/useBancos";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { guardarDinamicaContableConfiguracion, validarDinamicaContableConfiguracion } from "../../service/dinamica-contable.service";
import { toast } from "react-toastify";
import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { useMonedas } from "../../hooks/useMonedas";

export const useModalAgregarTransaccion = (
    onClose?: () => void,
    open?: boolean,
    patrimonioSeleccionado?: string,
    monedaSeleccionada?: string,
) => {
    const patrimonio = patrimonioSeleccionado ?? "";
    const bodyRequest = useDinamicaContableParams((s) => s.bodyRequest);
    // const monedaSeleccionadaModal = Number(bodyRequest.moneda || "0");

    const { control, handleSubmit, reset, watch } = useForm<TransaccionNuevaSchema>({
        resolver: yupResolver(transaccionNuevaSchema),
        defaultValues: {
            codigoTransaccion: undefined,
            nombre: "",
            debe: [{ cuenta: "", banco: "" }],
            haber: [{ cuenta: "", banco: "" }],
        }
    });

    const [debeCount, setDebeCount] = useState(1);
    const [haberCount, setHaberCount] = useState(1);

    const queryClient = useQueryClient();

    useEffect(() => {
        if (!open) return;
        reset({
            codigoTransaccion: undefined,
            nombre: "",
            debe: [{ cuenta: "", banco: "" }],
            haber: [{ cuenta: "", banco: "" }],
        });
        setDebeCount(1);
        setHaberCount(1);
    }, [open, reset]);

    const { bancoList } = useBancos(patrimonio);
    const monedaSeleccionadaModal = watch("moneda");

    const { mutate: validarCuadre, isPending: isValidating } = useMutation({
        mutationKey: ["validar-cuadre-nueva-trx"],
        mutationFn: validarDinamicaContableConfiguracion,
        onError: (error: any) => toast.error(error?.message || "El cuadre no es correcto"),
    });

    const { mutate: guardarConfig, isPending: isSaving } = useMutation({
        mutationKey: ["guardar-nueva-trx"],
        mutationFn: guardarDinamicaContableConfiguracion,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["get-dinamica-contable-configuracion"] });
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
            toast.success("Transacción creada correctamente");
            onClose?.();
        },
        onError: (error: any) => toast.error(error?.data || "Error al crear la transacción"),
    });

    const onSubmit = (data: TransaccionNuevaSchema) => {
        const procesarFila = (row: any, tipo: 'D' | 'H') => {
            const bancoSeleccionado = bancoList.find((b: any) => b.value === row.banco);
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

        const reglas = [
            ...(data.debe ?? []).map((row) => procesarFila(row, 'D')),
            ...(data.haber ?? []).map((row) => procesarFila(row, 'H')),
        ];

        validarCuadre(
            {
                patrimonio,
                trx: data.codigoTransaccion!,
                descripcion: data.nombre,
                moneda: Number(monedaSeleccionadaModal),
                reglas,
            },
            {
                onSuccess: () => {
                    guardarConfig({
                        patrimonio,
                        trx: data.codigoTransaccion!,
                        descripcion: data.nombre,
                        moneda: Number(monedaSeleccionadaModal),
                        reglas,
                    });
                }
            }
        );
    };

    const handleAddRow = (tipo: 'debe' | 'haber') => {
        if (tipo === 'debe') setDebeCount(p => p + 1);
        else setHaberCount(p => p + 1);
    };

    const handleRemoveRow = (tipo: 'debe' | 'haber') => {
        if (tipo === 'debe') { if (debeCount > 1) setDebeCount(p => p - 1); }
        else { if (haberCount > 1) setHaberCount(p => p - 1); }
    };

    const {
        monedasList,
        isFetchingMonedas
    } = useMonedas();

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        debeCount,
        haberCount,
        handleAddRow,
        handleRemoveRow,
        isSubmitting: isValidating || isSaving,
        patrimonio,

        monedasList, isFetchingMonedas
    };
};