import React from "react";
import Select, {
  SingleValue,
  components,
  OptionProps,
  SingleValueProps
} from "react-select";

import { PatrimonioOption } from "../interfaces/patrimonio-option.interface";
import { CuentaOption } from "../interfaces/cuenta-option.interface";
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap";
import { CuentasFilterValues } from "../interfaces/cuentas-filter.interface";

interface Props {
  filters: CuentasFilterValues;
  patrimonio: string;
  cuenta: string;
  patrimonioOptions: PatrimonioOption[];
  cuentasOptions: CuentaOption[];
  loadingPatrimonios: boolean;
  loadingCuentas: boolean;
  onChange: (name: keyof CuentasFilterValues, value: string) => void;
  onBuscar: () => void;
  onLimpiar: () => void;
}

const CustomOption = (
  props: OptionProps<CuentaOption, false>
) => {
  const { data, isSelected } = props;

  return (
    <components.Option {...props}>
      <div className="flex justify-between items-center px-2 py-2">

        <div className="flex items-center gap-3">

          <img
            src={getBankLogo(data.codigoBanco)}
            alt="Banco"
            className={`w-6 h-6 object-contain ${isSelected ? "brightness-0 invert" : ""
              }`}
          />

          <div>
            <div
              className={`text-sm font-medium ${isSelected ? "text-white" : "text-gray-800"
                }`}
            >
              {data.label}
            </div>

            <div
              className={`text-xs ${isSelected ? "text-white" : "text-gray-500"
                }`}
            >
              {data.numero}
            </div>
          </div>

        </div>

        <div
          className={`text-sm font-semibold ${isSelected ? "text-white" : "text-green-600"
            }`}
        >
          {data.saldoFormateado}
        </div>

      </div>
    </components.Option>
  );
};

const CustomSingleValue = (
  props: SingleValueProps<CuentaOption, false>
) => {
  const { data } = props;

  return (
    <components.SingleValue {...props}>
      <div className="flex items-center gap-2 ">

        <img
          src={getBankLogo(data.codigoBanco)}
          alt="Banco"
          className="w-5 h-5 object-contain"
        />

        <span className="text-sm">
          {data.numero}
        </span>

      </div>
    </components.SingleValue>
  );
};

const MovimientosFilterCard: React.FC<Props> = ({
  filters,
  patrimonio,
  cuenta,
  patrimonioOptions,
  cuentasOptions,
  loadingPatrimonios,
  loadingCuentas,
  onChange,
  onBuscar,
  onLimpiar
}) => {

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">

        {/* Patrimonio */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Patrimonio
          </label>

          <Select<PatrimonioOption>
            options={patrimonioOptions}
            value={
              patrimonioOptions.find(
                (option) => option.value === patrimonio
              ) || null
            }
            onChange={(option: SingleValue<PatrimonioOption>) =>
              onChange("patrimonio", option?.value ?? "")
            }
            placeholder="Seleccione"
            isClearable
            isLoading={loadingPatrimonios}
          />
        </div>

        {/* Buscar por cuenta */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Buscar por cuenta
          </label>

          <Select<CuentaOption>
            options={cuentasOptions}
            value={
              cuentasOptions.find(
                (option) => option.value === cuenta
              ) || null
            }
            onChange={(option: SingleValue<CuentaOption>) =>
              onChange("cuenta", option?.value ?? "")
            }
            placeholder="Seleccione"
            isClearable
            isLoading={loadingCuentas}
            isDisabled={!patrimonio}
            components={{
              Option: CustomOption,
              SingleValue: CustomSingleValue
            }}
          />
        </div>
        {/* NUEVO */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Buscar por macro
          </label>

          <input
            type="text"
            value={filters.nombreDocumento}
            onChange={(e) =>
              onChange("nombreDocumento", e.target.value)
            }
            placeholder="BBVA Mayo"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Fecha inicio
          </label>
          <input
            type="date"
            value={filters.fechaInicio}
            onChange={(e) => onChange("fechaInicio", e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div><div>
          <label className="block text-sm font-medium mb-1">
            Fecha fin
          </label>
          <input
            type="date"
            value={filters.fechaFin}
            onChange={(e) => onChange("fechaFin", e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        {/* Botones */}
        <div className="flex gap-3">
          <button
            onClick={onBuscar}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition transform text-white px-4 py-2 rounded-lg shadow-sm"
          >
            Buscar
          </button>

          <button
            onClick={onLimpiar}
            className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg"
          >
            Limpiar
          </button>
        </div>

      </div>

    </div>
  );
};

export default MovimientosFilterCard;