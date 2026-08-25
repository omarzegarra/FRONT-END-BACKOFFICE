import { useIndiceLibroMayorPreview } from "./hooks/useIndiceLibroMayorPreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { TituloResumen } from "./TituloResumen";
import { AccountingContext } from "./types/accounting";

interface IndiceLibroMayorPreviewProps {
  context: AccountingContext | null;
}

export const IndiceLibroMayorPreview = ({
  context,
}: IndiceLibroMayorPreviewProps) => {
  const { data, isLoading, isError } = useIndiceLibroMayorPreview(context);

  if (isLoading) {
    return <PreviewSkeleton />;
  }

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización del Índice del Libro Mayor.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" id="indice-libro-mayor-pdf">

      <TituloResumen 
        nomEmpresa={context.companyName} 
        tituloReporte={"SCOR409 INDICE DEL LIBRO MAYOR EN MONEDA NACIONAL AL : " + context.periodo}/>

      <div className="border rounded overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-3 py-2 text-left">Cuenta</th>
              <th className="px-3 py-2 text-left">Nombre de cuenta</th>
              <th className="px-3 py-2 text-right">Página</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={row.cuenta} className="border-t">
                <td className="px-3 py-2 font-mono text-gray-800">{row.cuenta.replace(/-/g, "")}</td>
                <td className="px-3 py-2 text-gray-800">{row.nombre}</td>
                <td className="px-3 py-2 text-right text-gray-800">{row.pagina}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};