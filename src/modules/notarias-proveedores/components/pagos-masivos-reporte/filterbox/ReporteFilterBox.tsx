"use client";

import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { DownloadArrowIcon } from "@global/icons";
import { useGetEmpresasQuery } from "modules/notarias-proveedores/hooks/useGetEmpresasQuery";
import { IClientePagoMasivoItem, IProveedorItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

interface FilterState {
  empresaId: number | null;
  pagadorId: number | null;
  proveedorId: number | null;
  fechaInicio: string;
  fechaFin: string;
}

interface Props {
  filter: FilterState;
  clientes: IClientePagoMasivoItem[];
  proveedores: IProveedorItem[];
  loadingClientes: boolean;
  loadingProveedores: boolean;
  canFiltrar: boolean;
  hasData: boolean;
  onChangeEmpresa: (v: number | null) => void;
  onChangePagador: (v: number | null) => void;
  onChangeProveedor: (v: number | null) => void;
  onChangeFechaInicio: (v: string) => void;
  onChangeFechaFin: (v: string) => void;
  onFiltrar: () => void;
  onExportExcel: () => void;
}

const floatingLabel: React.CSSProperties = {
  position: "absolute",
  top: "4px",
  left: "15px",
  color: "#56629C",
  zIndex: 10,
  fontWeight: "normal",
  fontSize: "12px",
  pointerEvents: "none",
};

const dateInputClass =
  "w-full h-[50px] rounded-[10px] border border-[#C0C8E4] bg-white px-[15px] pt-[18px] pb-[4px] text-[14px] text-[#3C4677] focus:outline-none focus:ring-1 focus:ring-blue-300 focus:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-calendar-picker-indicator]:mt-[-7px] [&::-webkit-calendar-picker-indicator]:cursor-pointer";

export const ReporteFilterBox = ({
  filter,
  clientes,
  proveedores,
  loadingClientes,
  loadingProveedores,
  canFiltrar,
  hasData,
  onChangeEmpresa,
  onChangePagador,
  onChangeProveedor,
  onChangeFechaInicio,
  onChangeFechaFin,
  onFiltrar,
  onExportExcel,
}: Props) => {
  const { data: empresas = [], isFetching: loadingEmpresas } = useGetEmpresasQuery();

  return (
    <div className="bg-white w-full px-4 py-6 rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <CustomSelectStandalone
          label="Empresa"
          width="100%"
          value={filter.empresaId != null ? String(filter.empresaId) : ""}
          onChange={(v) => onChangeEmpresa(v ? Number(v) : null)}
          options={empresas.map((e) => ({ value: String(e.id), label: e.label }))}
          isLoading={loadingEmpresas}
        />

        <CustomSelectStandalone
          label="Pagador"
          width="100%"
          value={filter.pagadorId != null ? String(filter.pagadorId) : ""}
          onChange={(v) => onChangePagador(v ? Number(v) : null)}
          options={clientes.map((c) => ({ value: String(c.id), label: c.razonSocial }))}
          isLoading={loadingClientes}
          disabled={!filter.empresaId}
        />

        <CustomSelectStandalone
          label="Proveedor"
          width="100%"
          value={filter.proveedorId != null ? String(filter.proveedorId) : ""}
          onChange={(v) => onChangeProveedor(v ? Number(v) : null)}
          options={proveedores.map((p) => ({ value: String(p.id), label: p.label }))}
          isLoading={loadingProveedores}
          disabled={!filter.empresaId}
        />

        {/* Fecha Inicio — floating label para igualar altura con CustomSelectStandalone */}
        <div className="relative h-[50px]">
          <label style={floatingLabel}>Fecha Inicio</label>
          <input
            type="date"
            value={filter.fechaInicio}
            max={filter.fechaFin || undefined}
            onChange={(e) => onChangeFechaInicio(e.target.value)}
            className={dateInputClass}
          />
        </div>

        {/* Fecha Fin — min bloqueado al valor de Fecha Inicio */}
        <div className="relative h-[50px]">
          <label style={floatingLabel}>Fecha Fin</label>
          <input
            type="date"
            value={filter.fechaFin}
            min={filter.fechaInicio || undefined}
            onChange={(e) => onChangeFechaFin(e.target.value)}
            className={dateInputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <CustomButton
          type="button"
          variant="primary"
          sizes="sm"
          onClick={onFiltrar}
          disabled={!canFiltrar}
          className="!h-[50px] !min-w-[120px]"
        >
          Filtrar
        </CustomButton>

        <CustomButton
          type="button"
          variant="outline"
          sizes="sm"
          onClick={onExportExcel}
          disabled={!hasData}
          className="!h-[50px] !min-w-[120px] flex items-center justify-center gap-1"
        >
          <DownloadArrowIcon sx={{ fontSize: 16 }} />
          Exportar
        </CustomButton>
      </div>
    </div>
  );
};
