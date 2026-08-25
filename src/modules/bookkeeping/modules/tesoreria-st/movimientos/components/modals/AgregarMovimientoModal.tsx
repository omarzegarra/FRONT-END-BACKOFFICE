import React, { useEffect, useMemo, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";

interface Props {
  open: boolean;
  onClose: () => void;

  patrimonio: any;
  cuentas: any[];

  onGuardar: (data: any) => void;
}

type Cuenta = {
  value: string;
  label: string;
  numero: string;
  codigoBanco: number;
};

type Banco = {
  value: string;
  label: string;
  cuentas: Cuenta[];
};

const initialForm = {
  banco: "",
  cuenta: "",
  concepto: "",
  nroReferencia: "",
  fecha: "",
  tipo: "DEBITO",
  monto: ""
};

export const AgregarMovimientoModal: React.FC<Props> = ({
  open,
  onClose,
  patrimonio,
  cuentas,
  onGuardar
}) => {

  const [form, setForm] = useState(initialForm);


  const bancosOptions = useMemo<Banco[]>(() => {

    const map: any = {};

    cuentas.forEach((c) => {
      if (!map[c.label]) {
        map[c.label] = {
          value: c.label,
          label: c.label,
          cuentas: []
        };
      }
      map[c.label].cuentas.push(c);
    });

    return Object.values(map);

  }, [cuentas]);

  const bancoSeleccionado = bancosOptions.find(b => b.label === form.banco);

  useEffect(() => {
    if (bancoSeleccionado?.cuentas.length === 1) {
      setForm(prev => ({
        ...prev,
        cuenta: bancoSeleccionado.cuentas[0].value
      }));
    } else {
      setForm(prev => ({
        ...prev,
        cuenta: ""
      }));
    }
  }, [form.banco, bancoSeleccionado]);

  useEffect(() => {
    setForm(initialForm);
  }, [open]);

  if (!open) return null;

  const esBancoValido = () => {
    const banco = form.banco?.toUpperCase() || "";

    return (
      banco.includes("BCP") ||
      banco.includes("CREDITO") ||
      banco.includes("BBVA")
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl w-[520px] shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="px-6 py-4 border-b bg-white">
          <h2 className="text-lg font-semibold text-gray-800">
            Agregar Movimiento
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Patrimonio: <span className="font-medium text-gray-700">
              {patrimonio?.label}
            </span>
          </p>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">

          {/* BANCO */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Banco
            </label>
            <Select
              options={bancosOptions}
              value={bancosOptions.find(b => b.value === form.banco) || null}
              getOptionValue={(option) => option.value}
              onChange={(opt: any) => {

                const banco = opt?.label?.toUpperCase() || "";

                const permitido =
                  banco.includes("BCP") ||
                  banco.includes("CREDITO") ||
                  banco.includes("BBVA");

                if (!permitido) {
                  toast.warning("Solo se permite Banco de Crédito (BCP) o BBVA");
                  return;
                }

                setForm({ ...form, banco: opt?.value || "" });
              }}
              placeholder="Seleccione banco"
            />
          </div>

          {/* CUENTA */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Cuenta
            </label>
            <Select
              options={bancoSeleccionado?.cuentas || []}
              value={
                bancoSeleccionado?.cuentas.find(c => c.value === form.cuenta)
              }
              onChange={(opt: any) =>
                setForm({ ...form, cuenta: opt?.value })
              }
              isDisabled={!form.banco || bancoSeleccionado?.cuentas.length === 1}
              getOptionLabel={(c: any) => c.numero}
              placeholder="Seleccione cuenta"
            />
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 gap-4">

            {/* CONCEPTO */}
            <div className="col-span-2">
              <label className="block text-xs text-gray-500 mb-1">
                Concepto
              </label>
              <input
                type="text"
                value={form.concepto}
                onChange={(e) => setForm({ ...form, concepto: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            {/* REFERENCIA */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Nro Referencia
              </label>
              <input
                type="text"
                value={form.nroReferencia}
                onChange={(e) => setForm({ ...form, nroReferencia: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            {/* FECHA */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Fecha Movimiento
              </label>
              <input
                type="date"
                value={form.fecha}
                onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            {/* TIPO */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Tipo
              </label>
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option value="DEBITO">Débito</option>
                <option value="CREDITO">Crédito</option>
              </select>
            </div>

            {/* MONTO */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Monto
              </label>
              <input
                type="number"
                value={form.monto}
                onChange={(e) => setForm({ ...form, monto: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-white">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            onClick={() => {
              if (!esBancoValido()) {
                toast.warning("Banco no permitido");
                return;
              }
              onGuardar(form);
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Guardar
          </button>

        </div>

      </div>
    </div>
  );
};
