"use client";

import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useGetEmpresasQuery } from "modules/notarias-proveedores/hooks/useGetEmpresasQuery";

interface Props {
  empresaId: number | null;
  pagadorId: number | null;
  proveedorId: number | null;
  comprobante: string;
  clientes: { id: number; razonSocial: string }[];
  proveedores: { id: number; label: string }[];
  loadingClientes: boolean;
  loadingProveedores: boolean;
  canFiltrar: boolean;
  canProcesar: boolean;
  onChangeEmpresa: (v: number | null) => void;
  onChangePagador: (v: number | null) => void;
  onChangeProveedor: (v: number | null) => void;
  onChangeComprobante: (v: string) => void;
  onFiltrar: () => void;
  onProcesar: () => void;
}

export const PagoMasivoFilterBox = ({
  empresaId,
  pagadorId,
  proveedorId,
  comprobante,
  clientes,
  proveedores,
  loadingClientes,
  loadingProveedores,
  canFiltrar,
  canProcesar,
  onChangeEmpresa,
  onChangePagador,
  onChangeProveedor,
  onChangeComprobante,
  onFiltrar,
  onProcesar,
}: Props) => {
  const { data: empresas = [], isFetching: loadingEmpresas } = useGetEmpresasQuery();

  return (
    <div className="bg-white w-full px-4 py-6 rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-2">
          <CustomSelectStandalone
            label="Empresa"
            width="100%"
            value={empresaId != null ? String(empresaId) : ""}
            onChange={(v) => onChangeEmpresa(v ? Number(v) : null)}
            options={empresas.map((e) => ({ value: String(e.id), label: e.label }))}
            isLoading={loadingEmpresas}
          />
        </div>

        <div className="md:col-span-2">
          <CustomSelectStandalone
            label="Pagador"
            width="100%"
            value={pagadorId != null ? String(pagadorId) : ""}
            onChange={(v) => onChangePagador(v ? Number(v) : null)}
            options={clientes.map((c) => ({ value: String(c.id), label: c.razonSocial }))}
            isLoading={loadingClientes}
            disabled={!empresaId}
          />
        </div>

        <div className="md:col-span-2">
          <CustomSelectStandalone
            label="Proveedor"
            width="100%"
            value={proveedorId != null ? String(proveedorId) : ""}
            onChange={(v) => onChangeProveedor(v ? Number(v) : null)}
            options={proveedores.map((p) => ({ value: String(p.id), label: p.label }))}
            isLoading={loadingProveedores}
            disabled={!empresaId}
          />
        </div>

        <div className="md:col-span-3 flex flex-col gap-1">
          <label className="text-[12px] text-[#14205B] leading-[16px]">Comprobante</label>
          <input
            type="text"
            placeholder="Buscar comprobante"
            value={comprobante}
            onChange={(e) => onChangeComprobante(e.target.value)}
            className="border border-[#777EA0] rounded-[6px] px-3 h-[50px] text-sm text-[#3C4677] placeholder:text-[#777EA0] focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <CustomButton
          type="button"
          variant="primary"
          sizes="sm"
          onClick={onFiltrar}
          disabled={!canFiltrar}
          className="md:col-span-1 w-full !min-w-0 !h-[50px]"
        >
          Filtrar
        </CustomButton>

        <CustomButton
          type="button"
          variant="primary"
          sizes="sm"
          onClick={onProcesar}
          disabled={!canProcesar}
          className="md:col-span-2 w-full !min-w-0 !h-[50px]"
        >
          Procesar
        </CustomButton>
      </div>
    </div>
  );
};
