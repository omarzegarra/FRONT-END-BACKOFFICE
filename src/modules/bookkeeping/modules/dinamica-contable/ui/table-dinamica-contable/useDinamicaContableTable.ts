import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { useDinamicaContableQuery } from "../../store/useDinamicaContableQuery";
import { getSumaRestaLabel } from "../filter-dinamica-contable/useFilterBoxDinamicaContable";

const buildReglaKey = (regla: any, index: number) => [
    regla.cuenta,
    regla.tipo,
    regla.sumaResta,
    regla.banco,
    regla.parametro,
    regla.cuentaBancaria,
    index,
].join("|");

export const useDinamicaContableTable = () => {
    const bodyRequest = useDinamicaContableParams((s) => s.bodyRequest);
    const localReglas = useDinamicaContableParams((s) => s.localReglas);
    const removedReglaKeys = useDinamicaContableParams((s) => s.removedReglaKeys);
    const removeReglaLocal = useDinamicaContableParams((s) => s.removeReglaLocal);

    const { data, isFetching } = useDinamicaContableQuery(bodyRequest);

    const hasFilters = Boolean(bodyRequest.patrimonio);

    if (!hasFilters) {
        return {
            dataTable: [],
            descripcion: "",
            isFetchingDataTable: false,
            removeReglaLocal
        };
    }

    const localReglasFiltradas = localReglas.filter((regla) =>
        String(regla.patrimonio ?? "") === String(bodyRequest.patrimonio ?? "")
    );

    const dataTable = [ ...(data?.data.reglas ?? []), ...localReglasFiltradas ]
        .map((regla, index) => ({
            ...regla,
            rowKey: buildReglaKey(regla, index),
            sumaResta: getSumaRestaLabel(regla.sumaResta)
        }))
        .filter((regla) => !removedReglaKeys.includes(regla.rowKey));

    return {
        dataTable,
        descripcion: data?.data.descripcion ?? "",
        isFetchingDataTable: isFetching,
        removeReglaLocal
    };
};