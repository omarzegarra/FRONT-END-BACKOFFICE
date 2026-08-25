"use client";

type Mode = "create" | "edit";

interface Props {
  isOpen: boolean;
  mode: Mode;
  nombre: string;
  categoriaId: string;
  tipoPagoId: string;
  tipoDocumentoId: string;
  numeroDocumento: string;
  codigoBanco: string;
  nroCuenta: string;
  bancos: { id: number; nombre: string; codigo: string }[];
  tiposPago: { label: string; value: string }[];
  categorias: { label: string; value: string }[];
  tiposDocumento: { label: string; value: string;  min: number; max: number | null; }[];

  setNombre: (v: string) => void;
  setCategoriaId: (v: string) => void;
  setTipoPagoId: (v: string) => void;
  setTipoDocumentoId: (v: string) => void;
  setNumeroDocumento: (v: string) => void;
  setCodigoBanco: (v: string) => void;
  setNroCuenta: (v: string) => void;
  onClose: () => void;
  onSubmit: () => void;

  handleTipoPagoChange: (v: string) => void;
}

const EntidadModal: React.FC<Props> = ({
  isOpen,
  mode,
  nombre,
  categoriaId,
  tipoPagoId,
  tipoDocumentoId,
  numeroDocumento,
  codigoBanco,
  nroCuenta,
  bancos,
  tiposPago,
  categorias,
  tiposDocumento,
  setNombre,
  setCategoriaId,
  setTipoDocumentoId,
  setNumeroDocumento,
  setCodigoBanco,
  setNroCuenta,
  onClose,
  onSubmit,
  handleTipoPagoChange,
}) => {
  if (!isOpen) return null;

  const showCategoria = tipoPagoId === "1";
  const esInstitucion = tipoPagoId === "2";

  const tipoSeleccionado = tiposDocumento.find(
    (t) => t.value === tipoDocumentoId
  );

  const esNumerico = ["1", "6"].includes(tipoDocumentoId);

  const esValido =
    !tipoSeleccionado ||
    (numeroDocumento.length >= tipoSeleccionado.min &&
      (!tipoSeleccionado.max ||
        numeroDocumento.length <= tipoSeleccionado.max));

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50">

      <div className="bg-white w-[520px] rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="px-6 py-4 bg-white shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            {mode === "create" ? "Nueva Entidad" : "Editar Entidad"}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            {mode === "create"
              ? "Completa los datos para registrar una nueva entidad"
              : "Modifica los datos de la entidad"}
          </p>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5">

          {/* GRID */}
          <div className="grid grid-cols-2 gap-4">

            {/* Tipo Pago */}
            <div className="col-span-2">
              <label className="text-xs text-gray-500 mb-1 block">
                Tipo de Pago
              </label>
              <select
                value={tipoPagoId}
                onChange={(e) => handleTipoPagoChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]"
              >
                <option value="">Seleccionar Tipo Pago</option>
                {tiposPago.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Categoría */}
            {showCategoria && (
              <div className="col-span-2">
                <label className="text-xs text-gray-500 mb-1 block">
                  Categoría
                </label>
                <select
                  value={categoriaId}
                  onChange={(e) => setCategoriaId(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                             focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]"
                >
                  <option value="">Seleccionar</option>
                  {categorias.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Tipo Documento */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">
                Tipo Documento
              </label>
              <select
                value={tipoDocumentoId}
                onChange={(e) => setTipoDocumentoId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]"
              >
                <option value="">Seleccionar</option>
                {tiposDocumento.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Número Documento */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">
                Número Documento
              </label>
              <input
                type="text"
                disabled={!tipoDocumentoId}
                value={numeroDocumento}
                onChange={(e) => {
                  let value = e.target.value;

                  if (esNumerico) value = value.replace(/\D/g, "");
                  if (tipoSeleccionado?.max) {
                    value = value.slice(0, tipoSeleccionado.max);
                  }

                  setNumeroDocumento(value);
                }}
                className={`w-full border rounded-lg px-3 py-2 text-sm
                  ${!esValido ? "border-red-500" : "border-gray-300"}
                  focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]`}
              />
            </div>

            {esInstitucion && (
              <>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">
                    Banco
                  </label>
                  <select
                    value={codigoBanco}
                    onChange={(e) => setCodigoBanco(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="">Seleccionar banco</option>
                    {bancos.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">
                    Número de cuenta
                  </label>
                  <input
                    type="text"
                    value={nroCuenta}
                    onChange={(e) => setNroCuenta(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </>
            )}

            {/* Nombre */}
            <div className="col-span-2">
              <label className="text-xs text-gray-500 mb-1 block">
                Nombre de la Entidad
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#0E1B4D]"
              />
            </div>

          </div>
        </div>

        {/* FOOTER */}
       <div className="flex justify-end gap-3 px-6 py-4 bg-white shadow-[0_-2px_6px_rgba(0,0,0,0.05)]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg text-gray-600
                       hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            onClick={onSubmit}
            className="px-5 py-2 text-sm bg-[#0E1B4D] text-white rounded-lg
                       hover:opacity-90"
          >
             {mode === "create" ? "Guardar" : "Actualizar"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default EntidadModal;