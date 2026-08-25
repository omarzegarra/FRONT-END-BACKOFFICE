import { useMemo } from "react";
import { GetCuentasContablesParams } from "../../plan-cuentas/interface/planCuentas.interface";
import { useCuentasContables } from "./useCuentasContables";

const PAGE_SIZE = 20;

export const useCuentaContableRow = (patrimonio: string) => {
    const params: GetCuentasContablesParams = useMemo(() => ({
        patrimonio,
        q: undefined,
        page: "0",
        size: "100",
    }), [patrimonio]);

    return useCuentasContables(params);
};