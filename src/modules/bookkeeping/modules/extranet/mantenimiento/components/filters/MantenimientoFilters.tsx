"use client";

import dynamic from "next/dynamic"; // ✅ IMPORT DINÁMICO

const Select = dynamic(() => import("react-select"), {
  ssr: false,
});

import {
  Categoria,
  FiltrosMantenimiento,
  TipoDocumento,
  TipoPago,
} from "../../interfaces/mantenimiento.interface";

interface Props {
  tab: "categoria" | "entidad";

  filtros: FiltrosMantenimiento;
  tiposPago: TipoPago[];
  categorias: Categoria[];
  tiposDocumento: TipoDocumento[];
  showCategoria: boolean;

  handleTipoPagoChange: (v: number | null) => void;
  handleCategoriaChange: (v: number | null) => void;
  handleTipoDocumentoChange: (v: string | null) => void;
  handleNumeroDocumentoChange: (v: string) => void;
  handleNombreChange: (v: string) => void;
  handleEstadoChange: (v: boolean | null) => void;

  limpiar: () => void;
  buscar: () => void;
  onOpenCategoria: () => void;
  onOpenEntidad: () => void;

  showCategoriaButton: boolean;
  showEntidadButton: boolean;
}

const customStyles = {
  control: (base: any, state: any) => ({
    ...base,
    minHeight: "36px",
    borderRadius: "6px",
    borderColor: state.isFocused ? "#0E1B4D" : "#d1d5db",
    boxShadow: "none",
    "&:hover": {
      borderColor: "#0E1B4D",
    },
  }),
  placeholder: (base: any) => ({ ...base, fontSize: "13px" }),
  singleValue: (base: any) => ({ ...base, fontSize: "13px" }),
};

const MantenimientoFilters: React.FC<Props> = ({
  tab,
  filtros,
  tiposPago,
  categorias,
  tiposDocumento,
  showCategoria,
  handleTipoPagoChange,
  handleCategoriaChange,
  handleTipoDocumentoChange,
  handleNumeroDocumentoChange,
  handleNombreChange,
  handleEstadoChange,
  limpiar,
  buscar,
  onOpenCategoria,
  onOpenEntidad,
  showCategoriaButton,
  showEntidadButton,
}) => {

  const tipoSeleccionado = tiposDocumento.find(
    (t) => t.id === filtros.tipoDocumentoId
  );

  const esValido =
    !tipoSeleccionado ||
    (filtros.numeroDocumento.length >= tipoSeleccionado.longitudMin &&
      (!tipoSeleccionado.longitudMax ||
        filtros.numeroDocumento.length <= tipoSeleccionado.longitudMax));

  const esNumerico = ["1", "6"].includes(filtros.tipoDocumentoId || "");

  return (
    <div className="bg-white px-6 py-5 rounded-xl shadow-sm">

      <div className="flex flex-wrap items-start gap-4 w-full">

        {/* Tipo Pago */}
        <div className="w-44">
          <label className="text-xs text-gray-500 mb-1 block">Tipo Pago</label>
          <Select
            styles={customStyles}
            isClearable
            placeholder="Seleccione"
            options={tiposPago.map(t => ({
              value: t.id,
              label: t.nombre,
            }))}
            value={
              tiposPago
                .map(t => ({ value: t.id, label: t.nombre }))
                .find(opt => opt.value === filtros.tipoPagoId) || null
            }
            onChange={(opt: any) =>
              handleTipoPagoChange(opt ? opt.value : null)
            }
          />
        </div>

        {/* Categoría SOLO ENTIDAD */}
        {tab === "entidad" && showCategoria && (
          <div className="w-44">
            <label className="text-xs text-gray-500 mb-1 block">Categoría</label>
            <Select
              styles={customStyles}
              isClearable
              placeholder="Seleccione"
              options={categorias.map(c => ({
                value: c.id,
                label: c.nombre,
              }))}
              value={
                categorias
                  .map(c => ({ value: c.id, label: c.nombre }))
                  .find(opt => opt.value === filtros.categoriaId) || null
              }
              onChange={(opt: any) =>
                handleCategoriaChange(opt ? opt.value : null)
              }
            />
          </div>
        )}

        {/* Tipo Doc + Número SOLO ENTIDAD */}
        {tab === "entidad" && (
          <>
            <div className="w-40">
              <label className="text-xs text-gray-500 mb-1 block">Tipo Doc</label>
              <Select
                styles={customStyles}
                isClearable
                placeholder="Seleccione"
                options={tiposDocumento.map(t => ({
                  value: t.id,
                  label: t.nombre,
                }))}
                value={
                  tiposDocumento
                    .map(t => ({ value: t.id, label: t.nombre }))
                    .find(opt => opt.value === filtros.tipoDocumentoId) || null
                }
                onChange={(opt: any) =>
                  handleTipoDocumentoChange(opt ? opt.value : null)
                }
              />
            </div>

            <div className="w-40 flex flex-col min-h-[60px]">
              <label className="text-xs text-gray-500 mb-1">N° Documento</label>

              <input
                disabled={!filtros.tipoDocumentoId}
                value={filtros.numeroDocumento}
                placeholder="N° de Documento"
                onChange={(e) => {
                  let value = e.target.value;

                  if (esNumerico) value = value.replace(/\D/g, "");
                  if (tipoSeleccionado?.longitudMax) {
                    value = value.slice(0, tipoSeleccionado.longitudMax);
                  }

                  handleNumeroDocumentoChange(value);
                }}
                className={`w-full h-[36px] px-2 rounded border text-sm 
                ${!esValido ? "border-red-500" : "border-gray-300"}`}
              />
            </div>
          </>
        )}

        {/* Nombre */}
        <div className="w-44">
          <label className="text-xs text-gray-500 mb-1 block">
            {tab === "categoria" ? "Nombre Categoría" : "Nombre"}
          </label>
          <input
            className="w-full h-[36px] px-2 rounded border border-gray-300 text-sm"
            value={filtros.nombre}
            onChange={(e) => handleNombreChange(e.target.value)}
            placeholder={tab === "categoria" ? "Nombre Categoría" : "Nombre Entidad"}
          />
        </div>

        {/* Estado */}
        <div className="w-36">
          <label className="text-xs text-gray-500 mb-1 block">Estado</label>
          <Select
            styles={customStyles}
            isClearable
            placeholder="Seleccione"
            options={[
              { value: true, label: "Activo" },
              { value: false, label: "Inactivo" },
            ]}
            value={
              filtros.estado === null
                ? null
                : {
                    value: filtros.estado,
                    label: filtros.estado ? "Activo" : "Inactivo",
                  }
            }
            onChange={(opt: any) =>
              handleEstadoChange(opt ? opt.value : null)
            }
          />
        </div>

        {/* BOTONES */}
        <div className="flex flex-col justify-end h-[60px]">
          <div className="flex gap-2">
            <button onClick={buscar} className="h-[36px] px-4 rounded border border-gray-300 text-sm hover:bg-[#0E1B4D] hover:text-white transition">
              Buscar
            </button>
            <button onClick={limpiar} className="h-[36px] px-4 rounded border border-gray-300 text-sm hover:bg-[#0E1B4D] hover:text-white transition">
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* ACCIONES */}
      <div className="flex justify-end mt-4 gap-2">

        {showCategoriaButton && (
          <button onClick={onOpenCategoria} className="h-[36px] px-4 rounded border border-gray-300 text-sm hover:bg-[#0E1B4D] hover:text-white transition">
            + Categoría
          </button>
        )}

        {showEntidadButton && (
          <button onClick={onOpenEntidad} className="h-[36px] px-4 rounded border border-gray-300 text-sm hover:bg-[#0E1B4D] hover:text-white transition">
            + Entidad
          </button>
        )}

      </div>
    </div>
  );
};

export default MantenimientoFilters;