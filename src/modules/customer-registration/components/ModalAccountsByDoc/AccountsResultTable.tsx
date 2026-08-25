import { useState, useMemo } from "react";

type AccountResult = {
  empresa: string
  codigoCliente: string;
  cuenta: string;
  tipoCuenta: string;
  funcionario: string;
};

type Props = {
  data: AccountResult[];
  pageSize?: number;
};

export const AccountsResultTable = ({
  data,
  pageSize = 5,
}: Props) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, page, pageSize]);

  if (!data.length) return null;

  return (
    <div className="w-full mt-6">
      {/* Tabla */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3">Empresa</th>
              <th className="px-4 py-3">Cod.Cliente</th>
              <th className="px-4 py-3">Tipo de cuenta</th>
              <th className="px-4 py-3">Funcionario</th>
              <th className="px-4 py-3">Nombre de la cuenta</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((row, index) => (
              <tr
                key={index}
                className="border-t hover:bg-gray-50"
              >
                <td className="px-4 py-3">{row.empresa}</td>
                <td className="px-4 py-3 font-medium">{row.codigoCliente}</td>
                <td className="px-4 py-3">{row.tipoCuenta}</td>
                <td className="px-4 py-3">{row.funcionario}</td>
                <td className="px-4 py-3">{row.cuenta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="flex items-center justify-between mt-4">
        <span className="text-sm text-gray-600">
          Página {page} de {totalPages}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Anterior
          </button>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};
