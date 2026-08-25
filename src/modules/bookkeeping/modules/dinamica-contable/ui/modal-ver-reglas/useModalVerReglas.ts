import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { eliminarReglaConfiguracion, getDinamicaContableConfiguracion } from "../../service/dinamica-contable.service";
import { getSumaRestaLabel } from "../filter-dinamica-contable/useFilterBoxDinamicaContable";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

const buildReglaKey = (regla: any, index: number) => [regla.cuenta, regla.tipo, regla.sumaResta, regla.banco, regla.parametro, regla.cuentaBancaria, index].join("|");

export const useModalVerReglas = (
    open: boolean,
    transaccion: IDinamicaTransaccionItem,
    patrimonio: string,
    moneda: string
) => {
    const localReglas = useDinamicaContableParams((s) => s.localReglas);
    const removedReglaKeys = useDinamicaContableParams((s) => s.removedReglaKeys);
    const removeReglaLocal = useDinamicaContableParams((s) => s.removeReglaLocal);
    const setLoader = useLoaderStore((s) => s.setLoader);
    const queryClient = useQueryClient();

    const trxValue = `${transaccion.trx}|0`;

    const { data, isFetching } = useQuery({
        queryKey: ["ver-reglas", patrimonio, trxValue, moneda],
        queryFn: () => getDinamicaContableConfiguracion({
            patrimonio,
            transacciones: trxValue,
            moneda
        }),
        enabled: open && Boolean(patrimonio),
    });

    const localReglasFiltradas = localReglas.filter(
        (r) =>
            String(r.patrimonio ?? "") === String(patrimonio) &&
            String(r.transacciones ?? "") === trxValue &&
            String(r.moneda ?? "") === String(moneda)
    );

    const dataTable = [...(data?.data.reglas ?? []), ...localReglasFiltradas]
        .map((regla, index) => ({
            ...regla,
            rowKey: buildReglaKey(regla, index),
            sumaResta: getSumaRestaLabel(regla.sumaResta),
        }))
        .filter((regla) => !removedReglaKeys.includes(regla.rowKey));

    const { mutate: eliminarRegla } = useMutation({
        mutationFn: (row: any) => eliminarReglaConfiguracion({
            patrimonio,
            trx: transaccion.trx,
            moneda,
            cuenta: String(row.cuenta),
            tipo: row.tipo
        }),
        onMutate: () => setLoader(true),
        onSuccess: (_, row) => {
            toast.success("Cuenta eliminada correctamente");
            removeReglaLocal(row.rowKey);
            queryClient.invalidateQueries({ queryKey: ["ver-reglas", patrimonio, trxValue, moneda] });
             queryClient.invalidateQueries({ queryKey: ["get-dinamica-contable-configuracion"] });
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || error?.message || "Error al eliminar la cuenta";
            toast.error(message);
        },
        onSettled: () => setLoader(false)
    });

    return { dataTable, isFetching, eliminarRegla };
};