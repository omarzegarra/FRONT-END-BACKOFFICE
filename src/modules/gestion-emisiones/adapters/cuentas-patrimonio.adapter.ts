import { AccountOption } from "modules/gestion-emisiones/components/patrimonios/components/shared/AccountSelect";
import { CuentaPatrimonio } from "modules/gestion-emisiones/types/cronograma.types";

export const adaptCuentasPatrimonio = (
  cuentas: CuentaPatrimonio[],
): AccountOption[] =>
  cuentas.map((item, index) => ({
    value: item.ccta,
    cuenta: item.ccta,
    banco: item.cbco,
    moneda: Number(item.tmon) === 2 ? "USD" : "SOL",
    key: `${item.ccta}-${index}`,
  }));
